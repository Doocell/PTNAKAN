import {
  getPondTelemetry,
  HERO_STATS,
  IMPLEMENTATION_STEPS,
  MISSION_ITEMS,
  POND_OPTIONS,
  PRODUCTS,
  VALUE_PROPOSITIONS
} from "@/lib/nakan-data";
import { NakanIcon } from "@/components/Icons";
import { SiteHeader } from "@/components/SiteHeader";
import { TelemetryWidget } from "@/components/TelemetryWidget";
import { DialogTriggerButton } from "@/components/DialogTriggerButton";
import { InteractiveDialogs } from "@/components/InteractiveDialogs";

export default function HomePage() {
  const initialTelemetry = getPondTelemetry("B3");

  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="hero-section" id="hero">
          <div className="hero-ambient hero-ambient-left" aria-hidden="true" />
          <div className="hero-ambient hero-ambient-right" aria-hidden="true" />

          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow-pill eyebrow-green-soft">
                <span
                  className="status-dot status-dot-green"
                  aria-hidden="true"
                />
                <span>Solusi IoT Peternakan &amp; Perikanan Indonesia</span>
              </div>

              <h1 className="hero-title">
                Nalar Teknologi,{" "}
                <span className="text-green">Ramah untuk Peternak.</span>
              </h1>

              <p className="hero-subtitle">
                Bantu peternak lele dan sapi skala kecil hingga menengah
                mengambil keputusan berbasis data real-time, bukan sekadar
                perkiraan.
              </p>

              <div className="hero-cta-row">
                <a href="#solusi" className="btn btn-green btn-lg">
                  <span>Jelajahi Solusi</span>
                  <NakanIcon name="arrow_forward" size={18} />
                </a>
                <a href="#konsultasi" className="btn btn-outline-surface btn-lg">
                  Hubungi Kami
                </a>
              </div>

              <div
                className="hero-stats-bar"
                aria-label="Ringkasan capaian operasional NAKAN"
              >
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="stat-item">
                    <span className={`stat-value text-${stat.tone}`}>
                      {stat.value}
                    </span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual">
              <TelemetryWidget
                initialTelemetry={initialTelemetry}
                pondOptions={POND_OPTIONS}
              />
            </div>
          </div>
        </section>

        <section className="section-band section-tinted" id="tentang-kami">
          <div className="container">
            <div className="section-header-centered">
              <span className="eyebrow-pill eyebrow-green-tag">
                Nilai &amp; Keunggulan
              </span>
              <h2 className="section-title">Mengapa Memilih Solusi NAKAN?</h2>
              <p className="section-subtitle">
                Menjawab tantangan nyata di lapangan dengan teknologi yang
                terjangkau, kokoh, dan mudah dipahami.
              </p>
            </div>

            <div className="value-cards-grid">
              {VALUE_PROPOSITIONS.map((card) => (
                <article key={card.id} className="value-card">
                  <div>
                    <div
                      className={`value-icon-box icon-box-${card.iconBoxTone}`}
                      aria-hidden="true"
                    >
                      <NakanIcon name={card.icon} size={28} />
                    </div>
                    <h3 className="card-title">{card.title}</h3>
                    <p className="card-body">{card.description}</p>
                  </div>

                  <div className="value-card-footer">
                    <span className={`capability-chip chip-${card.chipTone}`}>
                      <NakanIcon name={card.chipIcon} size={14} />
                      <span>{card.chipLabel}</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band section-white" id="solusi">
          <div className="container">
            <div className="section-header-centered">
              <span className="eyebrow-pill eyebrow-blue-tag">
                Solusi Teruji di Lapangan
              </span>
              <h2 className="section-title">Solusi Unggulan Kami</h2>
              <p className="section-subtitle">
                Dirancang tangguh menghadapi kelembapan tinggi kolam ikan dan
                medan terbuka padang gembala sapi.
              </p>
            </div>

            <div className="products-grid">
              {PRODUCTS.map((product) => (
                <article key={product.id} className="product-card">
                  <div>
                    <div className="product-card-top">
                      <span
                        className={`product-badge badge-solid-${product.badgeTone}`}
                      >
                        <NakanIcon name={product.badgeIcon} size={16} />
                        <span>{product.badgeLabel}</span>
                      </span>
                      <span
                        className={`product-domain text-${product.domainTone}`}
                      >
                        {product.domainLabel}
                      </span>
                    </div>

                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-desc">{product.description}</p>

                    <ul className="feature-checklist">
                      {product.checkpoints.map((point) => (
                        <li key={point}>
                          <NakanIcon
                            name="check_circle"
                            size={20}
                            className="check-icon"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="spec-box">
                      <span
                        className={`spec-heading text-${product.domainTone}`}
                      >
                        Spesifikasi Lapangan
                      </span>
                      <div className="spec-cells">
                        {product.specs.map((spec) => (
                          <div key={spec.value} className="spec-cell">
                            <strong className={`spec-val text-${spec.tone}`}>
                              {spec.value}
                            </strong>
                            <span className="spec-sub">{spec.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="product-cta-wrap">
                    <DialogTriggerButton
                      dialogId={`dialog-${product.id}`}
                      className={`btn btn-${product.ctaTone} btn-block`}
                    >
                      <span>{product.ctaLabel}</span>
                      <NakanIcon name="arrow_forward" size={18} />
                    </DialogTriggerButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band section-tinted" id="cara-kerja">
          <div className="container">
            <div className="section-header-centered">
              <span className="eyebrow-pill eyebrow-green-tag">
                Metodologi Teruji
              </span>
              <h2 className="section-title">
                Alur Implementasi Mudah &amp; Terpadu
              </h2>
              <p className="section-subtitle">
                4 langkah sederhana dari konsultasi hingga panen yang lebih
                optimal bersama tim teknis NAKAN.
              </p>
            </div>

            <ol className="steps-grid">
              {IMPLEMENTATION_STEPS.map((item) => (
                <li key={item.step} className="step-card">
                  <div
                    className={`step-number step-${item.tone}`}
                    aria-hidden="true"
                  >
                    {item.step}
                  </div>
                  <h3 className="step-title">{item.title}</h3>
                  <p className="step-desc">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-band section-white" id="visi-misi">
          <div className="container">
            <div className="vision-enclosure">
              <div className="vision-grid">
                <div className="vision-col">
                  <span className="eyebrow-pill eyebrow-green-tag w-fit">
                    Komitmen Jangka Panjang
                  </span>
                  <h2 className="section-title vision-heading">
                    Visi Kami Menuju 2030
                  </h2>

                  <blockquote className="vision-quote-card">
                    <p>
                      “Menjadi penyedia solusi teknologi peternakan dan
                      perikanan cerdas yang membantu peternak Indonesia bekerja
                      lebih efisien dan sejahtera pada tahun 2030.”
                    </p>
                  </blockquote>

                  <p className="vision-summary">
                    Transformasi digital agritech nusantara yang berkeadilan,
                    meningkatkan rasio konversi pakan (FCR) serta meminimalkan
                    angka mortalitas komoditas pangan nasional secara
                    berkelanjutan.
                  </p>
                </div>

                <div className="mission-col">
                  <h3 className="mission-heading">Misi Utama NAKAN</h3>

                  <div className="mission-list">
                    {MISSION_ITEMS.map((mission) => (
                      <div key={mission.id} className="mission-item">
                        <span
                          className={`mission-icon text-${mission.tone}`}
                          aria-hidden="true"
                        >
                          <NakanIcon name={mission.icon} size={22} />
                        </span>
                        <div>
                          <strong className="mission-title">
                            {mission.title}
                          </strong>
                          <p className="mission-desc">{mission.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-band section-white cta-section" id="konsultasi">
          <div className="container">
            <div className="cta-banner">
              <div className="cta-orb cta-orb-top" aria-hidden="true" />
              <div className="cta-orb cta-orb-bottom" aria-hidden="true" />

              <div className="cta-content">
                <span className="cta-eyebrow">
                  Langkah Nyata Pertanian Cerdas
                </span>
                <h2 className="cta-title">
                  Siap Tingkatkan Hasil Panen &amp; Ternak Anda?
                </h2>
                <p className="cta-subtitle">
                  Jadwalkan sesi konsultasi gratis bersama insinyur
                  agriteknologi kami. Kami siap melakukan survei lokasi dan
                  analisis kebutuhan perangkat Anda.
                </p>

                <div className="cta-buttons">
                  <DialogTriggerButton
                    dialogId="dialog-konsultasi"
                    className="btn btn-cta-white"
                  >
                    Mulai Konsultasi Gratis
                  </DialogTriggerButton>

                  <DialogTriggerButton
                    dialogId="dialog-katalog"
                    className="btn btn-cta-outline"
                  >
                    Unduh Katalog Solusi (PDF)
                  </DialogTriggerButton>
                </div>

                <div className="cta-reassurance">
                  <NakanIcon name="verified" size={16} />
                  <span>
                    Tanpa komitmen awal • Respon cepat dalam 1x24 jam
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <div className="footer-brand-row">
                <span className="brand-name">NAKAN</span>
                <span className="footer-brand-divider" aria-hidden="true">
                  |
                </span>
                <span className="footer-company-name">
                  PT NAKAN Agriteknologi Nusantara
                </span>
              </div>
              <p className="footer-desc">
                Pionir telemetri IoT terpadu untuk budidaya perikanan air tawar
                dan peternakan presisi di Indonesia. Memaksimalkan ketahanan
                pangan melalui rekayasa sensor lapangan.
              </p>
              <div className="footer-email-row">
                <NakanIcon name="mail" size={16} className="text-green" />
                <a
                  href="mailto:nakan.agriteknologi@gmail.com"
                  className="footer-email-link"
                >
                  nakan.agriteknologi@gmail.com
                </a>
              </div>
            </div>

            <div className="footer-links-col">
              <strong className="footer-heading">Navigasi Cepat</strong>
              <ul className="footer-nav-list">
                <li>
                  <a href="#tentang-kami">Tentang Perusahaan</a>
                </li>
                <li>
                  <a href="#solusi">Solusi IoT Perikanan &amp; Ternak</a>
                </li>
                <li>
                  <a href="#cara-kerja">Alur &amp; Integrasi Sensor</a>
                </li>
                <li>
                  <a href="#visi-misi">Visi &amp; Misi Kami</a>
                </li>
              </ul>
            </div>

            <div className="footer-address-col">
              <strong className="footer-heading">Pusat Operasional</strong>
              <p className="footer-address">
                Jl. Mintarsih Barat VI Jl. Kalisegoro Raya, Kalisegoro, Kec. Gn.
                Pati, Kota Semarang, Jawa Tengah 50229
              </p>
              <p className="footer-hours">
                Senin s.d. Jumat: 08.30 s.d. 17.30 WIB
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © 2026 PT NAKAN Agriteknologi Nusantara. Hak Cipta Dilindungi
              Undang-Undang.
            </p>
            <div className="footer-legal-links">
              <DialogTriggerButton
                dialogId="dialog-privasi"
                className="legal-link-btn"
              >
                Kebijakan Privasi
              </DialogTriggerButton>
              <DialogTriggerButton
                dialogId="dialog-ketentuan"
                className="legal-link-btn"
              >
                Syarat &amp; Ketentuan
              </DialogTriggerButton>
            </div>
          </div>
        </div>
      </footer>

      <InteractiveDialogs products={PRODUCTS} />
    </>
  );
}
