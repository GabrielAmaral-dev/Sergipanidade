import React, { useState } from "react";
import styles from "./SideBar.module.scss";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import BeachAccessOutlinedIcon from "@mui/icons-material/BeachAccessOutlined";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import FestivalOutlinedIcon from "@mui/icons-material/FestivalOutlined";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import HotelOutlinedIcon from "@mui/icons-material/HotelOutlined";
import LocalFloristOutlinedIcon from "@mui/icons-material/LocalFloristOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import SearchIcon from "@mui/icons-material/Search";

interface SideBarProps {
  onFilterClick?: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

const menuItems = [
  { icon: BeachAccessOutlinedIcon, label: "Praias", count: 12 },
  { icon: PaletteOutlinedIcon, label: "Artesanato", count: 8 },
  { icon: AccountBalanceOutlinedIcon, label: "Centros Históricos", count: 5 },
  { icon: LocalFloristOutlinedIcon, label: "Ecoturismo", count: 9 },
  { icon: RestaurantOutlinedIcon, label: "Restaurantes", count: 24 },
  { icon: FestivalOutlinedIcon, label: "Cultura & Festas", count: 7 },
  { icon: HotelOutlinedIcon, label: "Hospedagem", count: 18 },
  { icon: CameraAltOutlinedIcon, label: "Pontos Turísticos", count: 15 },
];

const SideBar: React.FC<SideBarProps> = ({
  onFilterClick,
  isOpen,
  onToggle,
}) => {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState("");

  const filteredItems = menuItems.filter((item) =>
    item.label.toLowerCase().includes(searchValue.toLowerCase()),
  );

  return (
    <aside
      className={`${styles.sidebarContainer} ${
        isOpen ? styles.open : styles.closed
      }`}
      aria-label="Menu de exploração do mapa"
    >
      {!isOpen ? (
        <button
          className={styles.collapsedButton}
          onClick={onToggle}
          aria-label="Abrir menu de exploração"
          aria-expanded={false}
          type="button"
        >
          <MapOutlinedIcon fontSize="small" />
          <span>Explorar</span>
          <ChevronRightIcon fontSize="small" />
        </button>
      ) : (
        <div className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <div className={styles.headerTop}>
              <div className={styles.logo}>
                <span className={styles.logoIcon}>
                  <MapOutlinedIcon fontSize="small" />
                </span>
                <div>
                  <div className={styles.logoTitle}>Explore</div>
                  <div className={styles.logoSubtitle}>Sergipe</div>
                </div>
              </div>
              <button
                className={styles.closeButton}
                onClick={onToggle}
                aria-label="Fechar menu"
                type="button"
              >
                <ChevronLeftIcon fontSize="small" />
              </button>
            </div>

            <div className={styles.searchContainer}>
              <SearchIcon className={styles.searchIcon} fontSize="small" />
              <input
                type="text"
                placeholder="Buscar destinos..."
                className={styles.searchInput}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              {searchValue && (
                <button
                  className={styles.searchClear}
                  onClick={() => setSearchValue("")}
                  aria-label="Limpar busca"
                  type="button"
                >
                  <CloseIcon fontSize="inherit" />
                </button>
              )}
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.sidebarBody}>
            <p className={styles.sectionLabel}>CATEGORIAS</p>

            {filteredItems.length === 0 ? (
              <div className={styles.emptyState}>
                <SearchIcon fontSize="large" />
                <p>Nenhuma categoria encontrada</p>
              </div>
            ) : (
              <ul className={styles.sidebarMenu}>
                {filteredItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.label}>
                      <button
                        className={`${styles.menuItem} ${
                          activeItem === item.label ? styles.active : ""
                        }`}
                        onClick={() =>
                          setActiveItem(
                            activeItem === item.label ? null : item.label,
                          )
                        }
                        type="button"
                      >
                        <span className={styles.menuIcon}>
                          <Icon fontSize="small" />
                        </span>
                        <span className={styles.menuLabel}>{item.label}</span>
                        <span className={styles.menuCount}>{item.count}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className={styles.divider} />
          <div className={styles.sidebarFooter}>
            <button
              className={styles.filterButton}
              onClick={onFilterClick}
              type="button"
            >
              <FilterAltOutlinedIcon fontSize="small" />
              Aplicar Filtros
            </button>
            <p className={styles.footerNote}>
              {activeItem
                ? `Filtrando: ${activeItem}`
                : "Selecione uma categoria"}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default SideBar;
