import React from 'react';
import styles from './Home.module.scss';

function Home() {
  return (
    <div className={styles.homePage}>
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

      <section className={styles.categories}>
        <div className={styles.sectionHeader}>
          <div>
            <span>Explore por Categorias</span>
            <h2>O que você quer descobrir hoje?</h2>
          </div>
          <a href="/mapa" className={styles.sectionLink}>Ver mais categorias</a>
        </div>

        <div className={styles.categoryGrid}>
          <article className={styles.categoryCard}>
            <h3>Restaurantes</h3>
            <p>Sabores regionais e experiências gastronômicas em Sergipe.</p>
          </article>
          <article className={styles.categoryCard}>
            <h3>Hotéis</h3>
            <p>Conforto e localização ideal para sua estadia.</p>
          </article>
          <article className={styles.categoryCard}>
            <h3>Cultura</h3>
            <p>Patrimônios históricos e eventos tradicionais para aproveitar.</p>
          </article>
        </div>
      </section>

      <section className={styles.mapSection}>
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

      <section className={styles.highlightSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span>O melhor de Sergipe</span>
          </div>
        </div>
        <div className={styles.highlightGrid}>
          <article className={styles.highlightCard}>
            <h3>Cristo do Gongo</h3>
          </article>
          <article className={styles.highlightCard}>
            <h3>História e arquitetura de São Cristóvão</h3>
          </article>
          <article className={styles.highlightCard}>
            <h3>Praias e natureza</h3>
          </article>
        </div>
      </section>
    </div>
  );
}

export default Home;
