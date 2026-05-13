import React from "react";
import styles from "./SideBar.module.scss";

interface SideBarProps {
  onFilterClick?: () => void;
}

const SideBar: React.FC<SideBarProps> = ({ onFilterClick }) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarTop}>
        <div className={styles.sidebarTitle}>Explore Sergipe</div>

        <div className={styles.searchContainer}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Buscar lugar..."
            className={styles.searchInput}
          />
        </div>

        <ul className={styles.sidebarMenu}>
          <li className={`${styles.menuItem} ${styles.active}`}>
            <span className={styles.icon}>🗺️</span> Mapa
          </li>
          <li className={styles.menuItem}>
            <span className={styles.icon}>🍴</span> Restaurantes
          </li>
          <li className={styles.menuItem}>
            <span className={styles.icon}>🛏️</span> Hoteis
          </li>
          <li className={styles.menuItem}>
            <span className={styles.icon}>🎭</span> Cultura
          </li>
        </ul>
      </div>

      <div className={styles.sidebarFooter}>
        <button className={styles.filterButton} onClick={onFilterClick}>
          Filter Map
        </button>
      </div>
    </aside>
  );
};

export default SideBar;
