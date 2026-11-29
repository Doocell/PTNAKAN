import { metric } from "@vercel/functions";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\s()-]{9,18}$/;

const COMMODITY_TAGS = new Map([
  ["NAKAN Akua (Kolam Lele & Nila)", "akua"],
  ["NAKAN Ternak (Peternakan Sapi)", "ternak"],
  ["Integrasi Akua & Ternak", "integrasi"]
]);

export async function POST(request) {
  const startedAt = performance.now();
  let outcome = "success";
  let commodity = "akua";

  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      outcome = "validation_error";
      metric("consultations.submitted", 1, { outcome, commodity: "unknown" });
      return Response.json(
        { ok: false, message: "Format permintaan harus berupa JSON." },
        { status: 415 }
      );
    }

    const body = await request.json();
    const nama = String(body?.nama || "").trim();
    const kontak = String(body?.kontak || "").trim();
    const solusi = String(body?.solusi || "NAKAN Akua (Kolam Lele & Nila)").trim();
    const catatan = String(body?.catatan || "").trim();

    commodity = COMMODITY_TAGS.get(solusi) || "other";

    const fieldErrors = {};
    if (nama.length < 2) {
      fieldErrors.nama = "Masukkan nama lengkap Anda (minimal 2 karakter).";
    }
    if (!EMAIL_RE.test(kontak) && !PHONE_RE.test(kontak)) {
      fieldErrors.kontak = "Masukkan nomor WhatsApp aktif atau alamat email yang valid.";
    }
    if (catatan.length < 8) {
      fieldErrors.catatan = "Tuliskan kota/kabupaten serta perkiraan jumlah kolam atau ternak Anda.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      outcome = "validation_error";
      metric("consultations.submitted", 1, { outcome, commodity });
      return Response.json(
        {
          ok: false,
          message: `Terdapat ${Object.keys(fieldErrors).length} kolom yang perlu diperbaiki sebelum dikirim.`,
          fieldErrors
        },
        { status: 400 }
      );
    }

    const referenceCode = `NKN-${Date.now().toString(36).slice(-5).toUpperCase()}`;
    metric("consultations.submitted", 1, { outcome, commodity });

    return Response.json(
      {
        ok: true,
        referenceCode,
        message: `Terima kasih, ${nama}. Permintaan konsultasi ${solusi} tercatat dengan kode referensi ${referenceCode}. Tim insinyur NAKAN akan menghubungi ${kontak} dalam 1x24 jam kerja.`
      },
      { status: 201 }
    );
  } catch (error) {
    outcome = "error";
    console.error("[api/consultations] Failed to process consultation request:", error);
    metric("consultations.submitted", 1, { outcome, commodity });
    return Response.json(
      {
        ok: false,
        message: "Terjadi kendala saat memproses permintaan konsultasi. Silakan coba kembali."
      },
      { status: 500 }
    );
  } finally {
    metric("consultations.duration_ms", performance.now() - startedAt, { outcome });
  }
}
