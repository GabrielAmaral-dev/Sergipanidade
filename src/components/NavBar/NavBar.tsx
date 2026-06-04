import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import styles from './NavBar.module.scss';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';

function NavBar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setMenuOpen(false);
  };

  return (
    <nav className={styles.navBar}>
      <div className={styles.logoContainer} onClick={() => handleNavClick('/Home')}>
        <img 
          src='../assets/logo-simplificada.png'
          alt="Sergipanidade" 
          className={styles.logoImage} 
        />
      </div>

      <ul className={styles.menu}>
        <li>
          <NavLink 
            to="/Home" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
          >
            Início
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/mapa" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
          >
            Mapa
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/estabelecimentos" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
          >
            Estabelecimentos
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/chat" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
          >
            Chat
          </NavLink>
        </li>
      </ul>

      <ul className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        <li>
          <NavLink 
            to="/Home" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
            onClick={() => setMenuOpen(false)}
          >
            Início
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/mapa" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
            onClick={() => setMenuOpen(false)}
          >
            Mapa
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/estabelecimentos" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
            onClick={() => setMenuOpen(false)}
          >
            Estabelecimentos
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/chat" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
            onClick={() => setMenuOpen(false)}
          >
            Chat
          </NavLink>
        </li>
      </ul>
      
      <div className={styles.actions}>
        <SearchIcon className={styles.icon} />
        <AccountCircleOutlinedIcon 
          className={styles.icon} 
          onClick={() => handleNavClick('/perfil')} 
        />
        <div 
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={toggleMenu}
        >
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
          <span className={styles.hamburgerLine}></span>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;