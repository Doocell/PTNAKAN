"use client";

import { useEffect, useRef, useState } from "react";
import { NakanIcon } from "@/components/Icons";

const INITIAL_FORM = {
  nama: "",
  kontak: "",
  solusi: "NAKAN Akua (Kolam Lele & Nila)",
  catatan: ""
};

export function InteractiveDialogs({ products }) {
  const [activeDialog, setActiveDialog] = useState(null);
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [summaryError, setSummaryError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submittingConsult, setSubmittingConsult] = useState(false);

  const [portalId, setPortalId] = useState("");
  const [portalResult, setPortalResult] = useState(null);
  const [submittingPortal, setSubmittingPortal] = useState(false);

  const dialogRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const namaRef = useRef(null);
  const kontakRef = useRef(null);
  const catatanRef = useRef(null);
  const portalInputRef = useRef(null);

  useEffect(() => {
    function handleOpen(event) {
      const { dialogId, commodity, trigger } = event.detail || {};
      if (!dialogId) return;
      lastTriggerRef.current = trigger || document.activeElement;
      if (commodity) {
        setFormValues((prev) => ({ ...prev, solusi: commodity }));
      }
      setFieldErrors({});
      setSummaryError("");
      setSuccessMessage("");
      setPortalResult(null);
      setActiveDialog(dialogId);
    }

    window.addEventListener("nakan:open-dialog", handleOpen);
    return () => window.removeEventListener("nakan:open-dialog", handleOpen);
  }, []);

  useEffect(() => {
    const dialogEl = dialogRef.current;
    if (!dialogEl) return;

    if (activeDialog && !dialogEl.open) {
      dialogEl.showModal();
    } else if (!activeDialog && dialogEl.open) {
      dialogEl.close();
    }
  }, [activeDialog]);

  function closeDialog() {
    setActiveDialog(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === "function") {
      requestAnimationFrame(() => trigger.focus());
      lastTriggerRef.current = null;
    }
  }

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      closeDialog();
    }
  }

  function switchToConsultation(commodity) {
    setFormValues((prev) => ({ ...prev, solusi: commodity }));
    setFieldErrors({});
    setSummaryError("");
    setSuccessMessage("");
    setActiveDialog("dialog-konsultasi");
  }

  function handlePrintCatalog() {
    closeDialog();
    setTimeout(() => window.print(), 80);
  }

  async function handleConsultSubmit(event) {
    event.preventDefault();
    setSubmittingConsult(true);
    setSummaryError("");
    setSuccessMessage("");

    try {
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues)
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        const errs = data.fieldErrors || {};
        setFieldErrors(errs);
        setSummaryError(
          data.message || "Periksa kembali isian formulir konsultasi Anda."
        );
        if (errs.nama) namaRef.current?.focus();
        else if (errs.kontak) kontakRef.current?.focus();
        else if (errs.catatan) catatanRef.current?.focus();
        return;
      }

      setFieldErrors({});
      setSuccessMessage(data.message);
      setFormValues((prev) => ({
        ...INITIAL_FORM,
        solusi: prev.solusi
      }));
    } catch {
      setSummaryError(
        "Gagal mengirim permintaan konsultasi. Periksa koneksi jaringan Anda."
      );
    } finally {
      setSubmittingConsult(false);
    }
  }

  async function handlePortalSubmit(event) {
    event.preventDefault();
    setSubmittingPortal(true);
    setPortalResult(null);

    try {
      const res = await fetch("/api/portal/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portalId })
      });
      const data = await res.json();
      setPortalResult({
        ok: Boolean(res.ok && data.ok),
        message: data.message
      });
      if (!res.ok) {
        portalInputRef.current?.focus();
      }
    } catch {
      setPortalResult({
        ok: false,
        message: "Gagal menghubungi layanan verifikasi mitra."
      });
    } finally {
      setSubmittingPortal(false);
    }
  }

  const selectedProduct =
    activeDialog === "dialog-akua"
      ? products[0]
      : activeDialog === "dialog-ternak"
        ? products[1]
        : null;

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby="active-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        closeDialog();
      }}
      onClick={handleBackdropClick}
    >
      {activeDialog === "dialog-konsultasi" ? (
        <div className="modal-card">
          <div className="modal-header">
            <div>
              <span className="eyebrow-pill eyebrow-green-tag">
                Survei &amp; Analisis Kebutuhan
              </span>
              <h2 id="active-modal-title" className="modal-title">
                Jadwalkan Konsultasi Gratis
              </h2>
            </div>
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Tutup dialog konsultasi"
              onClick={closeDialog}
            >
              <NakanIcon name="close" size={20} />
            </button>
          </div>

          <form
            className="modal-form"
            onSubmit={handleConsultSubmit}
            noValidate
          >
            {summaryError ? (
              <div className="form-alert form-alert-error" role="alert">
                {summaryError}
              </div>
            ) : null}

            {successMessage ? (
              <div
                className="form-alert form-alert-success"
                role="status"
                aria-live="polite"
              >
                {successMessage}
              </div>
            ) : null}

            <div className="form-field">
              <label htmlFor="field-nama">Nama Lengkap</label>
              <input
                ref={namaRef}
                type="text"
                id="field-nama"
                name="nama"
                autoComplete="name"
                placeholder="Nama Anda"
                value={formValues.nama}
                aria-invalid={fieldErrors.nama ? "true" : undefined}
                aria-describedby={fieldErrors.nama ? "err-nama" : undefined}
                onChange={(e) =>
                  setFormValues((prev) => ({ ...prev, nama: e.target.value }))
                }
              />
              {fieldErrors.nama ? (
                <p id="err-nama" className="field-error">
                  {fieldErrors.nama}
                </p>
              ) : null}
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="field-kontak">
                  Nomor WhatsApp atau Email
                </label>
                <input
                  ref={kontakRef}
                  type="text"
                  id="field-kontak"
                  name="kontak"
                  autoComplete="tel"
                  placeholder="08xxxxxxxxxx atau email@contoh.id"
                  value={formValues.kontak}
                  aria-invalid={fieldErrors.kontak ? "true" : undefined}
                  aria-describedby={
                    fieldErrors.kontak ? "err-kontak" : undefined
                  }
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      kontak: e.target.value
                    }))
                  }
                />
                {fieldErrors.kontak ? (
                  <p id="err-kontak" className="field-error">
                    {fieldErrors.kontak}
                  </p>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="field-solusi">Fokus Komoditas</label>
                <select
                  id="field-solusi"
                  name="solusi"
                  value={formValues.solusi}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      solusi: e.target.value
                    }))
                  }
                >
                  <option value="NAKAN Akua (Kolam Lele & Nila)">
                    NAKAN Akua (Kolam Lele &amp; Nila)
                  </option>
                  <option value="NAKAN Ternak (Peternakan Sapi)">
                    NAKAN Ternak (Peternakan Sapi)
                  </option>
                  <option value="Integrasi Akua & Ternak">
                    Integrasi Akua &amp; Ternak
                  </option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="field-catatan">Lokasi &amp; Skala Usaha</label>
              <textarea
                ref={catatanRef}
                id="field-catatan"
                name="catatan"
                rows={3}
                placeholder="Tuliskan kota/kabupaten serta jumlah kolam atau ekor sapi Anda..."
                value={formValues.catatan}
                aria-invalid={fieldErrors.catatan ? "true" : undefined}
                aria-describedby={
                  fieldErrors.catatan ? "err-catatan" : undefined
                }
                onChange={(e) =>
                  setFormValues((prev) => ({
                    ...prev,
                    catatan: e.target.value
                  }))
                }
              />
              {fieldErrors.catatan ? (
                <p id="err-catatan" className="field-error">
                  {fieldErrors.catatan}
                </p>
              ) : null}
            </div>

            <div className="modal-footer-actions">
              <button
                type="button"
                className="btn btn-outline-surface"
                onClick={closeDialog}
              >
                Batal
              </button>
              <button
                type="submit"
                className="btn btn-green"
                disabled={submittingConsult}
              >
                {submittingConsult
                  ? "Mengirim Permintaan..."
                  : "Kirim Permintaan Konsultasi"}
              </button>
            </div>
          </form>
        </div>
      ) : selectedProduct ? (
        <div className="modal-card">
          <div className="modal-header">
            <div>
              <span
                className={
                  selectedProduct.badgeTone === "blue"
                    ? "eyebrow-pill eyebrow-blue-tag"
                    : "eyebrow-pill eyebrow-green-tag"
                }
              >
                {selectedProduct.domainLabel}
              </span>
              <h2 id="active-modal-title" className="modal-title">
                Detail Teknis {selectedProduct.title}
              </h2>
            </div>
            <button
              type="button"
              className="modal-close-btn"
              aria-label={`Tutup detail ${selectedProduct.title}`}
              onClick={closeDialog}
            >
              <NakanIcon name="close" size={20} />
            </button>
          </div>

          <div className="modal-body-copy">
            <p>{selectedProduct.modalSummary}</p>
            <ul className="modal-spec-list">
              {selectedProduct.modalSpecs.map((specLine) => (
                <li key={specLine}>{specLine}</li>
              ))}
            </ul>
          </div>

          <div className="modal-footer-actions">
            <button
              type="button"
              className="btn btn-outline-surface"
              onClick={closeDialog}
            >
              Tutup
            </button>
            <button
              type="button"
              className={
                selectedProduct.ctaTone === "blue"
                  ? "btn btn-blue"
                  : "btn btn-green"
              }
              onClick={() =>
                switchToConsultation(selectedProduct.commodityOption)
              }
            >
              Konsultasikan {selectedProduct.title}
            </button>
          </div>
        </div>
      ) : activeDialog === "dialog-katalog" ? (
        <div className="modal-card">
          <div className="modal-header">
            <div>
              <span className="eyebrow-pill eyebrow-blue-tag">
                Dokumen Ringkasan Solusi
              </span>
              <h2 id="active-modal-title" className="modal-title">
                Katalog Teknis PT NAKAN 2026
              </h2>
            </div>
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Tutup dialog katalog"
              onClick={closeDialog}
            >
              <NakanIcon name="close" size={20} />
            </button>
          </div>

          <div className="modal-body-copy">
            <p>
              Ringkasan spesifikasi perangkat keras <strong>NAKAN Akua</strong>{" "}
              dan <strong>NAKAN Ternak</strong> dapat disimpan ke PDF langsung
              melalui fitur cetak browser atau dikirimkan beserta estimasi
              kebutuhan unit sesuai luas lahan Anda.
            </p>
            <ul className="modal-spec-list">
              <li>
                <strong>Paket NAKAN Akua:</strong> Node sensor air IP68 (Suhu,
                pH, DO), kontroler auto-feeder ESP32, dan akses dashboard FCR.
              </li>
              <li>
                <strong>Paket NAKAN Ternak:</strong> Unit collar GPS dan
                akselerometer IP67, gateway LoRa 15 km, serta pemantauan
                geofence.
              </li>
            </ul>
          </div>

          <div className="modal-footer-actions">
            <button
              type="button"
              className="btn btn-outline-surface"
              onClick={handlePrintCatalog}
            >
              Cetak / Simpan ke PDF
            </button>
            <button
              type="button"
              className="btn btn-green"
              onClick={() => switchToConsultation("Integrasi Akua & Ternak")}
            >
              Minta Penawaran Resmi
            </button>
          </div>
        </div>
      ) : activeDialog === "dialog-portal" ? (
        <div className="modal-card">
          <div className="modal-header">
            <div>
              <span className="eyebrow-pill eyebrow-blue-tag">
                Akses Dashboard Mitra
              </span>
              <h2 id="active-modal-title" className="modal-title">
                Portal Monitoring Peternak
              </h2>
            </div>
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Tutup portal mitra"
              onClick={closeDialog}
            >
              <NakanIcon name="close" size={20} />
            </button>
          </div>

          <form
            className="modal-form"
            onSubmit={handlePortalSubmit}
            noValidate
          >
            <p className="modal-helper-text">
              Masukkan ID perangkat yang diberikan saat instalasi lapangan oleh
              teknisi NAKAN (contoh uji: <strong>NKN-SMG-014</strong>).
            </p>

            {portalResult ? (
              <div
                className={
                  portalResult.ok
                    ? "form-alert form-alert-success"
                    : "form-alert form-alert-error"
                }
                role={portalResult.ok ? "status" : "alert"}
              >
                {portalResult.message}
              </div>
            ) : null}

            <div className="form-field">
              <label htmlFor="portal-id">ID Mitra atau Email Terdaftar</label>
              <input
                ref={portalInputRef}
                type="text"
                id="portal-id"
                name="portalId"
                placeholder="Contoh: NKN-SMG-014"
                value={portalId}
                aria-invalid={
                  portalResult && !portalResult.ok ? "true" : undefined
                }
                onChange={(e) => setPortalId(e.target.value)}
              />
            </div>

            <div className="modal-footer-actions">
              <button
                type="button"
                className="btn btn-outline-surface"
                onClick={closeDialog}
              >
                Tutup
              </button>
              <button
                type="submit"
                className="btn btn-blue"
                disabled={submittingPortal}
              >
                {submittingPortal ? "Memeriksa ID..." : "Verifikasi ID Mitra"}
              </button>
            </div>
          </form>
        </div>
      ) : activeDialog === "dialog-privasi" ? (
        <div className="modal-card">
          <div className="modal-header">
            <h2 id="active-modal-title" className="modal-title">
              Kebijakan Privasi
            </h2>
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Tutup kebijakan privasi"
              onClick={closeDialog}
            >
              <NakanIcon name="close" size={20} />
            </button>
          </div>
          <div className="modal-body-copy">
            <p>
              PT NAKAN Agriteknologi Nusantara melindungi kerahasiaan data
              kualitas air kolam, titik koordinat ternak, serta identitas kontak
              mitra pembudidaya dan peternak.
            </p>
            <ul className="modal-spec-list">
              <li>
                Data sensor kolam dan posisi GPS ternak hanya dapat diakses oleh
                pemilik akun terdaftar dan teknisi pendamping yang diberi izin.
              </li>
              <li>
                Informasi kontak pada formulir konsultasi hanya digunakan untuk
                penjadwalan survei teknis dan komunikasi layanan resmi.
              </li>
            </ul>
          </div>
          <div className="modal-footer-actions">
            <button
              type="button"
              className="btn btn-green"
              onClick={closeDialog}
            >
              Mengerti
            </button>
          </div>
        </div>
      ) : activeDialog === "dialog-ketentuan" ? (
        <div className="modal-card">
          <div className="modal-header">
            <h2 id="active-modal-title" className="modal-title">
              Syarat &amp; Ketentuan Layanan
            </h2>
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Tutup syarat dan ketentuan"
              onClick={closeDialog}
            >
              <NakanIcon name="close" size={20} />
            </button>
          </div>
          <div className="modal-body-copy">
            <p>
              Penggunaan perangkat keras dan sistem dashboard telemetri PT NAKAN
              Agriteknologi Nusantara mengikuti ketentuan operasional lapangan
              berikut:
            </p>
            <ul className="modal-spec-list">
              <li>
                <strong>Kalibrasi &amp; Instalasi:</strong> Pemasangan awal dan
                kalibrasi probe dilakukan bersama teknisi NAKAN sesuai kondisi
                kolam atau kandang.
              </li>
              <li>
                <strong>Garansi &amp; Pendampingan:</strong> Perangkat dilindungi
                dukungan perawatan berkala selama dioperasikan sesuai batas
                proteksi IP perangkat.
              </li>
            </ul>
          </div>
          <div className="modal-footer-actions">
            <button
              type="button"
              className="btn btn-green"
              onClick={closeDialog}
            >
              Tutup
            </button>
          </div>
        </div>
      ) : (
        <div className="modal-card">
          <h2 id="active-modal-title" className="sr-only">
            Dialog Informasi NAKAN
          </h2>
        </div>
      )}
    </dialog>
  );
}
