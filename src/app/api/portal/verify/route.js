import { metric } from "@vercel/functions";

const DEMO_PARTNERS = new Map([
  [
    "NKN-SMG-014",
    {
      partnerName: "Kelompok Pembudidaya Mina Makmur (Gunungpati, Semarang)",
      activeUnits: "4 Node NAKAN Akua • Status Gateway Online",
      status: "active"
    }
  ],
  [
    "NKN-B3-DEMO",
    {
      partnerName: "Unit Percontohan PT NAKAN Agriteknologi Nusantara",
      activeUnits: "Kolam B3 Induk Lele & 3 Collar Sapi Blok Timur",
      status: "active"
    }
  ]
]);

export async function POST(request) {
  const startedAt = performance.now();
  let outcome = "success";

  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      outcome = "validation_error";
      metric("portal.verified", 1, { outcome });
      return Response.json(
        { ok: false, message: "Format permintaan harus berupa JSON." },
        { status: 415 }
      );
    }

    const body = await request.json();
    const rawId = String(body?.portalId || "").trim();

    if (rawId.length < 3) {
      outcome = "validation_error";
      metric("portal.verified", 1, { outcome });
      return Response.json(
        {
          ok: false,
          message: "Masukkan ID Mitra (contoh: NKN-SMG-014) atau email terdaftar terlebih dahulu."
        },
        { status: 400 }
      );
    }

    const normalized = rawId.toUpperCase();
    const partner = DEMO_PARTNERS.get(normalized);

    if (!partner) {
      outcome = "unregistered";
      metric("portal.verified", 1, { outcome });
      return Response.json(
        {
          ok: false,
          message: `ID "${rawId}" belum terhubung ke perangkat aktif. Gunakan kode contoh NKN-SMG-014 atau hubungi nakan.agriteknologi@gmail.com untuk aktivasi instalasi baru.`
        },
        { status: 404 }
      );
    }

    metric("portal.verified", 1, { outcome });
    return Response.json({
      ok: true,
      partner,
      message: `ID terverifikasi: ${partner.partnerName} (${partner.activeUnits}).`
    });
  } catch (error) {
    outcome = "error";
    console.error("[api/portal/verify] Failed to verify partner ID:", error);
    metric("portal.verified", 1, { outcome });
    return Response.json(
      {
        ok: false,
        message: "Gagal memeriksa ID Mitra saat ini. Silakan ulangi sesaat lagi."
      },
      { status: 500 }
    );
  } finally {
    metric("portal.duration_ms", performance.now() - startedAt, { outcome });
  }
}
