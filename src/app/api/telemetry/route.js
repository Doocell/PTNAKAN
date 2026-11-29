import { metric } from "@vercel/functions";
import { getPondTelemetry } from "@/lib/nakan-data";

const KNOWN_PONDS = new Set(["B3", "A1", "C2", "D4"]);

export async function GET(request) {
  const startedAt = performance.now();
  let outcome = "success";
  let pondTag = "unknown";

  try {
    const { searchParams } = new URL(request.url);
    const requestedPond = (searchParams.get("pond") || "B3").toUpperCase();

    if (!KNOWN_PONDS.has(requestedPond)) {
      outcome = "not_found";
      metric("telemetry.queried", 1, { outcome, pond: pondTag });
      return Response.json(
        {
          ok: false,
          message: `Unit kolam "${requestedPond}" tidak ditemukan dalam daftar gateway aktif.`
        },
        { status: 404 }
      );
    }

    pondTag = requestedPond;
    const payload = getPondTelemetry(requestedPond);

    if (payload.state === "error") {
      outcome = "sensor_offline";
    } else if (payload.state === "empty") {
      outcome = "unconfigured";
    }

    metric("telemetry.queried", 1, { outcome, pond: pondTag });
    return Response.json(
      {
        ok: true,
        fetchedAt: new Date().toISOString(),
        telemetry: payload
      },
      {
        headers: {
          "Cache-Control": "no-store"
        }
      }
    );
  } catch (error) {
    outcome = "error";
    console.error("[api/telemetry] Failed to read telemetry snapshot:", error);
    metric("telemetry.queried", 1, { outcome, pond: pondTag });
    return Response.json(
      {
        ok: false,
        message: "Gagal memuat telemetri kolam. Silakan coba beberapa saat lagi."
      },
      { status: 500 }
    );
  } finally {
    metric("telemetry.duration_ms", performance.now() - startedAt, { outcome });
  }
}
