import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import styles from './NavBar.module.scss';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';

function NavBar() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navBar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.logoContainer} onClick={() => navigate('/Home')}>
        <div className={styles.logoMark}>
          <img 
            src='/assets/logo-simplificada.png'
            alt="Sergipanidade" 
            className={styles.logoImage} 
          />
        </div>
        <span className={styles.brandText}>ergipanidade</span>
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
        {/* <li>
          <NavLink 
            to="/chat" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
          >
            Chat
          </NavLink>
        </li> */}
        <li>
          <NavLink 
            to="/roteiro" 
            className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
          >
            Roteiro
          </NavLink>
        </li>
      </ul>

      
      <div className={styles.actions}>
        <div className={styles.iconWrapper}>
          <SearchIcon className={styles.icon} />
        </div>
        <div className={styles.iconWrapper} onClick={() => navigate('/perfil')}>
          <AccountCircleOutlinedIcon className={styles.icon} />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;