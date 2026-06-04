import React from "react";
import styles from './Footer.module.scss';

function Footer(){
  return(
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Sobre</h3>
          <ul className={styles.sectionList}>
            <li><a href="#" className={styles.sectionLink}>Sobre Sergipanidade</a></li>
            <li><a href="#" className={styles.sectionLink}>Nossa Missão</a></li>
            <li><a href="#" className={styles.sectionLink}>Carreiras</a></li>
          </ul>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Suporte</h3>
          <ul className={styles.sectionList}>
            <li><a href="#" className={styles.sectionLink}>Central de Ajuda</a></li>
            <li><a href="#" className={styles.sectionLink}>Contato</a></li>
            <li><a href="#" className={styles.sectionLink}>FAQ</a></li>
          </ul>
        </div>

        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Legal</h3>
          <ul className={styles.sectionList}>
            <li><a href="#" className={styles.sectionLink}>Privacidade</a></li>
            <li><a href="#" className={styles.sectionLink}>Termos</a></li>
            <li><a href="#" className={styles.sectionLink}>Cookies</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>&copy; 2024 Sergipanidade. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer;