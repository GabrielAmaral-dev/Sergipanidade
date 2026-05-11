import React, { useEffect, useRef } from 'react';
import styles from './Home.module.scss';

/* ─── hook: scroll-reveal ─────────────────────────────────────────────────── */
function useScrollReveal(selector = '[data-reveal]') {
    useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(selector);

    const observer = new IntersectionObserver(
        (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealed);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector]);
}

/* ─── component ───────────────────────────────────────────────────────────── */
function Home() {
  useScrollReveal();

  return (
    <div className={styles.homePage}>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.pretitle}>Explore Sergipe</span>
          <h1>Descubra Sergipe</h1>
          <p>
            Encontre os melhores destinos, restaurantes e experiências no estado.
            Viva o litoral, a cultura e as cores de Sergipe em uma jornada feita para você.
          </p>
          <div className={styles.heroActions}>
            <button className={styles.primaryButton}>Ver atrações</button>
            <button className={styles.secondaryButton}>Abrir mapa</button>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────────────────────── */}
      <section
        className={styles.categories}
        data-reveal
        data-delay="0"
      >
        <div className={styles.sectionHeader}>
          <div>
            <span>Explore por Categorias</span>
            <h2>O que você quer descobrir hoje?</h2>
          </div>
          <a href="/mapa" className={styles.sectionLink}>Ver mais categorias</a>
        </div>

        <div className={styles.categoryGrid}>
          {[
            { title: 'Restaurantes', desc: 'Sabores regionais e experiências gastronômicas em Sergipe.' },
            { title: 'Hotéis',       desc: 'Conforto e localização ideal para sua estadia.' },
            { title: 'Cultura',      desc: 'Patrimônios históricos e eventos tradicionais para aproveitar.' },
          ].map((card, i) => (
            <article
              key={card.title}
              className={`${styles.categoryCard} ${styles.revealItem}`}
              data-reveal
              style={{ '--delay': `${i * 100}ms` } as React.CSSProperties}
            >
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── MAP ──────────────────────────────────────────────────────────── */}
      <section
        className={styles.mapSection}
        data-reveal
      >
        <div className={styles.mapCard}>
          <span>Explore o Mapa</span>
          <h2>Veja os principais pontos turísticos de Sergipe em um só lugar.</h2>
          <p>Use o mapa interativo para planejar seus passeios e descobrir os melhores locais.</p>
          <button className={styles.primaryButton}>Abrir Mapa</button>
        </div>
        <div className={styles.mapPreview}>
          <div className={styles.mapPin}>•</div>
        </div>
      </section>

      {/* ── HIGHLIGHTS ───────────────────────────────────────────────────── */}
      <section
        className={styles.highlightSection}
        data-reveal
      >
        <div className={styles.sectionHeader}>
          <div>
            <span>O melhor de Sergipe</span>
          </div>
        </div>
        <div className={styles.highlightGrid}>
          {[
            'Cristo do Gongo',
            'História e arquitetura de São Cristóvão',
            'Praias e natureza',
          ].map((title, i) => (
            <article
              key={title}
              className={`${styles.highlightCard} ${styles.revealItem}`}
              data-reveal
              style={{ '--delay': `${i * 120}ms` } as React.CSSProperties}
            >
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;