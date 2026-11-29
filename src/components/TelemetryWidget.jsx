"use client";

import { useRef, useState, useTransition } from "react";
import { NakanIcon } from "@/components/Icons";

const TERRAIN_MAP_SVG = (
  <svg
    className="gps-terrain-svg"
    viewBox="0 0 340 120"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M0,40 Q80,20 180,60 T340,30 L340,120 L0,120 Z"
      fill="rgba(27, 109, 36, 0.14)"
    />
    <path
      d="M0,80 Q120,40 220,90 T340,70 L340,120 L0,120 Z"
      fill="rgba(27, 109, 36, 0.22)"
    />
    <polygon
      points="30,20 310,15 290,105 40,95"
      fill="none"
      stroke="#1b6d24"
      strokeWidth="2"
      strokeDasharray="4 4"
    />
  </svg>
);

export function TelemetryWidget({ initialTelemetry, pondOptions }) {
  const [selectedPond, setSelectedPond] = useState(initialTelemetry.pondId);
  const [telemetry, setTelemetry] = useState(initialTelemetry);
  const [networkError, setNetworkError] = useState("");
  const [isPending, startTransition] = useTransition();
  const cacheRef = useRef(new Map([[initialTelemetry.pondId, initialTelemetry]]));
  const selectRef = useRef(null);

  async function selectPond(nextPondId) {
    setSelectedPond(nextPondId);
    setNetworkError("");

    const cached = cacheRef.current.get(nextPondId);
    if (cached && cached.state === "live") {
      setTelemetry(cached);
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch(
          `/api/telemetry?pond=${encodeURIComponent(nextPondId)}`,
          { cache: "no-store" }
        );
        const json = await res.json();
        if (!res.ok || !json.ok) {
          setNetworkError(
            json.message || "Gagal mengambil paket sensor dari gateway."
          );
          return;
        }
        cacheRef.current.set(nextPondId, json.telemetry);
        setTelemetry(json.telemetry);
      } catch {
        setNetworkError(
          "Koneksi ke server telemetri terputus. Periksa jaringan Anda lalu coba kembali."
        );
      }
    });
  }

  function openInstallDialog(event) {
    window.dispatchEvent(
      new CustomEvent("nakan:open-dialog", {
        detail: {
          dialogId: "dialog-konsultasi",
          commodity: "NAKAN Akua (Kolam Lele & Nila)",
          trigger: event.currentTarget
        }
      })
    );
  }

  function resetToMainPond() {
    selectPond("B3");
    selectRef.current?.focus();
  }

  const effectiveState = isPending
    ? "loading"
    : networkError
      ? "network_error"
      : telemetry.state;

  const dotClass =
    effectiveState === "live"
      ? "status-dot status-dot-green"
      : effectiveState === "loading"
        ? "status-dot status-dot-blue"
        : effectiveState === "empty"
          ? "status-dot status-dot-muted"
          : "status-dot status-dot-error";

  const statusLabel =
    effectiveState === "loading"
      ? "Sinkronisasi Paket Sensor..."
      : effectiveState === "network_error"
        ? "Gangguan Jaringan Telemetri"
        : telemetry.headerStatus;

  return (
    <div className="telemetry-card" aria-labelledby="telemetry-heading">
      <div className="telemetry-header">
        <div className="telemetry-live-label" id="telemetry-heading">
          <span className={dotClass} aria-hidden="true" />
          <span>{statusLabel}</span>
        </div>

        <div className="pond-selector-wrap">
          <label htmlFor="pond-state-select" className="sr-only">
            Pilih unit kolam pemantauan
          </label>
          <select
            ref={selectRef}
            id="pond-state-select"
            className="pond-badge-select"
            value={selectedPond}
            aria-controls="telemetry-body"
            onChange={(e) => selectPond(e.target.value)}
          >
            {pondOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div id="telemetry-body" aria-live="polite">
        {effectiveState === "loading" ? (
          <div className="telemetry-view state-box">
            <div className="state-indicator">
              <span className="loading-bar" aria-hidden="true" />
              <strong className="state-title">
                Mengambil paket telemetri LoRa dari {selectedPond}...
              </strong>
              <p className="state-desc">
                Menghubungkan gateway tepi kolam untuk membaca suhu air, derajat pH, dan oksigen terlarut terbaru.
              </p>
            </div>
          </div>
        ) : effectiveState === "empty" ? (
          <div className="telemetry-view state-box">
            <div className="state-indicator">
              <strong className="state-title">
                {telemetry.emptyInfo.title}
              </strong>
              <p className="state-desc">{telemetry.emptyInfo.description}</p>
              <div className="state-actions">
                <button
                  type="button"
                  className="btn btn-green btn-sm"
                  onClick={openInstallDialog}
                >
                  Jadwalkan Instalasi
                </button>
                <button
                  type="button"
                  className="btn btn-outline-blue btn-sm"
                  onClick={resetToMainPond}
                >
                  Kembali ke Kolam B3
                </button>
              </div>
            </div>
          </div>
        ) : effectiveState === "error" || effectiveState === "network_error" ? (
          <div className="telemetry-view state-box">
            <div className="state-indicator state-error" role="alert">
              <strong className="state-title">
                {networkError
                  ? "Gagal Memuat Data Telemetri"
                  : telemetry.errorInfo.title}
              </strong>
              <p className="state-desc">
                {networkError || telemetry.errorInfo.description}
              </p>
              <div className="state-actions">
                <button
                  type="button"
                  className="btn btn-green btn-sm"
                  onClick={resetToMainPond}
                >
                  Lihat Kolam B3 Aktif
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="telemetry-view">
            <div className="telemetry-metrics-grid">
              {telemetry.metrics.map((metricItem) => (
                <div key={metricItem.id} className="metric-cell">
                  <div className="metric-top">
                    <span
                      className={
                        metricItem.tone === "green"
                          ? "metric-icon text-green"
                          : "metric-icon text-blue"
                      }
                      aria-hidden="true"
                    >
                      <NakanIcon name={metricItem.icon} size={18} />
                    </span>
                    <span className="metric-tag">{metricItem.badge}</span>
                  </div>

                  <div className="metric-mid">
                    <span className="metric-name">{metricItem.label}</span>
                    <strong className="metric-reading">
                      {metricItem.value}
                      {metricItem.unit ? (
                        <>
                          {" "}
                          <small>{metricItem.unit}</small>
                        </>
                      ) : null}
                    </strong>
                  </div>

                  <span className="metric-foot">{metricItem.footnote}</span>
                </div>
              ))}
            </div>

            <div className="gps-widget">
              <div className="gps-header">
                <div className="gps-title">
                  <NakanIcon name="location" size={17} className="text-green" />
                  <span>{telemetry.cattle.title}</span>
                </div>
                <span className="gps-active-count">
                  {telemetry.cattle.activeLabel}
                </span>
              </div>

              <div
                className="gps-map-canvas"
                role="img"
                aria-label="Peta geofence peternakan menampilkan tiga sapi berkalung sensor aktif di dalam batas aman"
              >
                {TERRAIN_MAP_SVG}
                {telemetry.cattle.collars.map((collar) => (
                  <div
                    key={collar.id}
                    className={`collar-pin collar-slot-${collar.slot}`}
                  >
                    <span className="collar-dot" aria-hidden="true" />
                    <span>{collar.id}</span>
                  </div>
                ))}
              </div>

              <div className="gps-footer">
                <span>
                  Daya Baterai Collar:{" "}
                  <strong>{telemetry.cattle.batteryPct}</strong> (
                  {telemetry.cattle.batteryLife})
                </span>
                <span className="gps-safe-label">
                  {telemetry.cattle.geofenceStatus}
                </span>
              </div>
            </div>

            <div className="feeder-toast">
              <NakanIcon
                name="check_circle"
                size={18}
                className="text-green shrink-0"
              />
              <span>{telemetry.feederNotice}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
