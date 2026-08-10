import Head from 'next/head';

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Ben-Idriss DJOMBI — Community Manager & Consultant Marketing Digital</title>
        <meta
          name="description"
          content="Community Manager & Consultant en marketing numérique orienté performance et automatisation."
        />
      </Head>

      <nav>
        <div className="wrap">
          <div className="logo">
            Ben-Idriss <span>DJOMBI</span>
          </div>
          <div className="navlinks">
            <a onClick={() => scrollTo('about')}>À propos</a>
            <a onClick={() => scrollTo('experience')}>Expérience</a>
            <a onClick={() => scrollTo('skills')}>Compétences</a>
            <a onClick={() => scrollTo('projects')}>Réalisations</a>
          </div>
          <a className="navcta" onClick={() => scrollTo('contact')}>
            Me contacter
          </a>
        </div>
      </nav>

      <header className="hero">
        <div className="wrap">
          <div>
            <div className="eyebrow">DISPONIBLE POUR NOUVELLE MISSION</div>
            <h1>
              Je transforme votre <span className="hl">audience</span> en{' '}
              <span className="hl">clients</span>, automatiquement.
            </h1>
            <p className="lead">
              Community Manager & Consultant en marketing numérique orienté performance.
              Je construis des systèmes de contenu, de capture de leads et de suivi automatisé
              (CRM, Zapier, funnels) qui font le travail à votre place.
            </p>
            <div className="btnrow">
              <a className="btn btn-primary" onClick={() => scrollTo('contact')}>
                Discuter d&apos;un projet
              </a>
              <a className="btn btn-ghost" onClick={() => scrollTo('projects')}>
                Voir mes réalisations
              </a>
            </div>
          </div>
          <div className="hero-portrait">
            <div className="stat-chip chip-1">
              <div className="num">30+</div>
              <div className="lbl">Personnes formées</div>
            </div>
            <img src="/images/profile.jpg" alt="Ben-Idriss Djombi" />
            <div className="stat-chip chip-2">
              <div className="num">15+</div>
              <div className="lbl">Entrepreneurs accompagnés</div>
            </div>
          </div>
        </div>
      </header>

      <div className="pipeline">
        <div className="wrap">
          <div className="pstep"><span className="dot"></span>Contenu</div>
          <div className="parrow">→</div>
          <div className="pstep"><span className="dot"></span>Formulaire</div>
          <div className="parrow">→</div>
          <div className="pstep"><span className="dot"></span>CRM</div>
          <div className="parrow">→</div>
          <div className="pstep"><span className="dot"></span>Suivi automatisé</div>
          <div className="parrow">→</div>
          <div className="pstep"><span className="dot"></span>Client</div>
        </div>
      </div>

      <section id="about">
        <div className="wrap">
          <div className="about-grid">
            <div>
              <div className="sec-tag">À propos</div>
              <h2 style={{ marginBottom: 20 }}>Le contenu attire. Le système convertit.</h2>
              <p>
                Je suis spécialisé en community management orienté résultats. Mon objectif
                n&apos;est pas seulement de publier du contenu, mais de transformer une audience
                en opportunités commerciales.
              </p>
              <p>
                J&apos;ai mis en place des systèmes automatisés combinant formulaires, CRM et
                messaging (Zapier, Google Sheets, Notion) qui font le travail de suivi à ma
                place — et à celle de mes clients.
              </p>
              <ul>
                <li>Capturer des leads automatiquement</li>
                <li>Envoyer des messages personnalisés</li>
                <li>Assurer le suivi des prospects sans effort manuel</li>
              </ul>
            </div>
            <div className="about-card">
              <img src="/images/desk.jpg" alt="Ben-Idriss Djombi au travail" />
            </div>
          </div>
        </div>
      </section>

      <div className="statsband">
        <div className="wrap">
          <div className="statitem">
            <div className="n"><span>15+</span></div>
            <div className="l">Entrepreneurs & entreprises accompagnés</div>
          </div>
          <div className="statitem">
            <div className="n"><span>30+</span></div>
            <div className="l">Personnes formées en ligne</div>
          </div>
          <div className="statitem">
            <div className="n"><span>31,25</span>%</div>
            <div className="l">Taux de conversion sur un funnel actif</div>
          </div>
          <div className="statitem">
            <div className="n"><span>2 009</span></div>
            <div className="l">Abonnés LinkedIn (Ben-Innov Digital)</div>
          </div>
        </div>
      </div>

      <section id="experience">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag">Expérience</div>
            <h2>Ce que j&apos;ai construit sur le terrain</h2>
          </div>
          <div className="exp-list">
            <div className="exp-item">
              <div>
                <div className="role">Community Manager</div>
                <div className="org">Freelance</div>
                <span className="badge">31,25% conversion</span>
              </div>
              <ul>
                <li>Gestion de pages sociales avec stratégie orientée conversion</li>
                <li>Mise en place de funnels (contenu → formulaire → CRM)</li>
                <li>Automatisation du suivi des prospects avec Zapier (Gmail, WhatsApp, Sheets connectés)</li>
                <li>Augmentation de l&apos;engagement et génération de leads mesurable</li>
              </ul>
            </div>
            <div className="exp-item">
              <div>
                <div className="role">Formateur</div>
                <div className="org">Ben-Innov Digital</div>
                <span className="badge">15+ accompagnés</span>
              </div>
              <ul>
                <li>Formation Canva, IA et marketing digital</li>
                <li>Accompagnement de 15+ entrepreneurs et 3 entreprises</li>
                <li>Mise en place de systèmes d&apos;acquisition digitale et gestion des réseaux sociaux</li>
              </ul>
            </div>
            <div className="exp-item">
              <div>
                <div className="role">Formateur</div>
                <div className="org">Design Pro Afrique</div>
                <span className="badge">30+ formés</span>
              </div>
              <ul>
                <li>Formation en ligne au marketing digital</li>
                <li>Plus de 30 personnes formées</li>
                <li>Accompagnement des entrepreneurs sur les systèmes d&apos;acquisition digitale</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="skills">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag">Compétences</div>
            <h2>Quatre briques, un seul système</h2>
          </div>
          <div className="skills-grid">
            <div className="skill-card">
              <div className="ix">01</div>
              <h3>Acquisition & contenu</h3>
              <ul><li>Stratégie social media</li><li>Copywriting</li><li>Storytelling</li></ul>
            </div>
            <div className="skill-card">
              <div className="ix">02</div>
              <h3>Conversion & leads</h3>
              <ul><li>Funnels</li><li>Call-to-action</li><li>Landing pages</li></ul>
            </div>
            <div className="skill-card">
              <div className="ix">03</div>
              <h3>Automatisation</h3>
              <ul><li>Zapier</li><li>CRM (HubSpot / Notion / Sheets)</li><li>Workflows automatisés</li></ul>
            </div>
            <div className="skill-card">
              <div className="ix">04</div>
              <h3>Outils</h3>
              <ul><li>Canva</li><li>Meta Business Suite</li><li>Google Sheets</li><li>IA</li></ul>
            </div>
          </div>
        </div>
      </section>

      <section id="projects">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag">Réalisations</div>
            <h2>Des systèmes, des créations, des résultats</h2>
          </div>
          <div className="proj-grid">
            <div className="proj-card">
              <div className="proj-shot">
                <img src="/images/zapier.jpg" alt="Système d'automatisation Zapier" />
              </div>
              <div className="proj-body">
                <div className="num">Projet 01</div>
                <h3>Système de suivi & automatisation</h3>
                <p>
                  Écosystème Zapier connecté (Gmail, CRM, Google Sheets, WhatsApp) pour capturer
                  et suivre les prospects automatiquement, sans action manuelle.
                </p>
              </div>
            </div>

            <div className="proj-card">
              <div
                className="proj-shot"
                style={{
                  background: 'linear-gradient(135deg,var(--electric-blue),var(--deep-blue))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{ color: '#fff', textAlign: 'center', padding: 20 }}>
                  <div className="mono" style={{ fontSize: '2.2rem', fontWeight: 700 }}>2 009</div>
                  <div className="mono" style={{ fontSize: '0.8rem', opacity: 0.85 }}>abonnés LinkedIn</div>
                </div>
              </div>
              <div className="proj-body">
                <div className="num">Projet 02</div>
                <h3>Page personnelle — Ben-Idriss Djombi</h3>
                <p>Fondateur Ben-Innov Digital. 100+ abonnés Facebook, 2 009 abonnés LinkedIn.</p>
                <div className="proj-links">
                  <a href="https://www.linkedin.com/in/ben-idriss-djombi-57b294306" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                  <a href="https://www.facebook.com/share/1G7pFXXHwj/" target="_blank" rel="noreferrer">Facebook ↗</a>
                </div>
              </div>
            </div>

            <div className="proj-card">
              <div
                className="proj-shot"
                style={{
                  background: 'linear-gradient(135deg,var(--green),var(--electric-blue))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{
                  color: '#fff', textAlign: 'center', padding: 20,
                  fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: '1.2rem',
                }}>
                  NTC Matoko&apos;s<br />Construction
                </div>
              </div>
              <div className="proj-body">
                <div className="num">Projet 03</div>
                <h3>NTC Matoko&apos;s Construction</h3>
                <p>Page client accompagnée : gestion et animation de la présence sociale.</p>
                <div className="proj-links">
                  <a href="https://www.facebook.com/share/18ekB7sAyf/" target="_blank" rel="noreferrer">Facebook ↗</a>
                </div>
              </div>
            </div>

            <div className="proj-card">
              <div
                className="proj-shot"
                style={{
                  background: 'linear-gradient(135deg,var(--deep-blue),var(--green))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{ color: '#fff', textAlign: 'center', padding: 20 }}>
                  <div className="mono" style={{ fontSize: '2.2rem', fontWeight: 700 }}>17</div>
                  <div className="mono" style={{ fontSize: '0.8rem', opacity: 0.85 }}>membres formés</div>
                </div>
              </div>
              <div className="proj-body">
                <div className="num">Projet 04</div>
                <h3>Design Pro Afrique</h3>
                <p>Communauté de formation Canva, IA et marketing digital.</p>
                <div className="proj-links">
                  <a href="https://www.facebook.com/share/1GkpvNPRAy/" target="_blank" rel="noreferrer">Facebook ↗</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="event" style={{ background: 'var(--card)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag">De l&apos;idée à la diffusion</div>
            <h2>Un événement, conçu et animé de bout en bout</h2>
          </div>
          <div className="gallery-grid-2">
            <div className="proj-card">
              <div className="proj-shot" style={{ aspectRatio: '4/5' }}>
                <img src="/images/flyer-event.jpg" alt="Flyer événement de lancement" style={{ objectPosition: 'top' }} />
              </div>
              <div className="proj-body">
                <div className="num">Communication</div>
                <h3>Événement Spécial de Lancement</h3>
                <p>
                  Conception du visuel de promotion pour le lancement conjoint de Ben-Innov
                  Digital & La Voix des Jeunes : 3 mois de formation gratuite, certification +
                  accompagnement.
                </p>
              </div>
            </div>
            <div className="proj-card">
              <div className="proj-shot">
                <img src="/images/meet.jpg" alt="Visioconférence en direct de l'événement" />
              </div>
              <div className="proj-body">
                <div className="num">Animation</div>
                <h3>Diffusion en direct</h3>
                <p>
                  Animation de la visioconférence de lancement en direct, avec les intervenants
                  et les participants réunis pour l&apos;événement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-tag">Créations graphiques</div>
            <h2>Quelques designs réalisés pour mes clients & projets</h2>
          </div>
          <div className="gallery-grid-4">
            <div className="about-card"><img src="/images/personal-branding.jpg" alt="Personal Branding" /></div>
            <div className="about-card"><img src="/images/nous-recrutons.jpg" alt="Affiche recrutement" /></div>
            <div className="about-card"><img src="/images/operation-tabitha.jpg" alt="Affiche collecte de dons" /></div>
            <div className="about-card"><img src="/images/business-card.jpg" alt="Carte de visite" /></div>
          </div>

          <div style={{ marginTop: 22 }}>
            <div className="proj-card" style={{ maxWidth: 420 }}>
              <div className="proj-shot" style={{ aspectRatio: '4/5' }}>
                <img src="/images/flyer-career.jpg" alt="Flyer 3 mois pour lancer ta carrière digitale" style={{ objectPosition: 'top' }} />
              </div>
              <div className="proj-body">
                <div className="num">Ben-Innov Digital</div>
                <h3>Communication de marque</h3>
                <p>Visuel de présentation du programme de formation gratuite.</p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 56 }}>
            <div className="sec-tag" style={{ marginBottom: 14 }}>Aperçu de mon univers créatif</div>
            <div className="gallery-grid-2" style={{ gridTemplateColumns: 'repeat(2,1fr)' }}>
              <div className="about-card"><img src="/images/grid-ben-innov.jpg" alt="Créations Ben-Innov Digital" /></div>
              <div className="about-card"><img src="/images/grid-design-pro.jpg" alt="Créations Design Pro Afrique" /></div>
              <div className="about-card"><img src="/images/grid-ads.jpg" alt="Créations Archivage Data Solutions" /></div>
              <div className="about-card"><img src="/images/grid-canva-phone.jpg" alt="Créations diverses Canva" /></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <div className="contact">
            <h2>Parlons de votre projet</h2>
            <p className="lead2">
              Stratégie de contenu, génération de leads, automatisation CRM & Zapier — dites-moi
              ce dont vous avez besoin.
            </p>
            <div className="contact-grid">
              <a className="contact-card" href="https://wa.me/242068878879" target="_blank" rel="noreferrer">
                <div className="k">WhatsApp</div>
                <div className="v">+242 06 887 8879</div>
              </a>
              <a className="contact-card" href="https://wa.me/242044519112" target="_blank" rel="noreferrer">
                <div className="k">WhatsApp</div>
                <div className="v">+242 04 451 9112</div>
              </a>
              <a className="contact-card" href="mailto:idrissdjombi10@gmail.com">
                <div className="k">Email</div>
                <div className="v">idrissdjombi10@gmail.com</div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>© 2026 Ben-Idriss Djombi — Community Manager & Consultant Marketing Digital</footer>
    </>
  );
}
