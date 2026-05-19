import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import styles from './NavBar.module.scss';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';

function NavBar() {
  const navigate = useNavigate();

  return (
    <nav className={styles.navBar}>
      <div className={styles.logoContainer} onClick={() => navigate('/Home')}>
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

      
      <div className={styles.actions}>
        <SearchIcon className={styles.icon} />
        {/* Adicionado o evento onClick e o cursor pointer para indicar que é clicável */}
        <AccountCircleOutlinedIcon 
          className={styles.icon} 
          onClick={() => navigate('/perfil')} 
          style={{ cursor: 'pointer' }}
        />
      </div>
    </nav>
  );
};

export default NavBar;