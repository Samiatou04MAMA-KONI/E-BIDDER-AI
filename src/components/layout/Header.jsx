import React, { useState } from 'react';
import styles from './Header.module.css';
import LOGO from '../../assets/images/LOGO FOND SOMBRE.png';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Fermer le menu mobile quand on clique sur un lien
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  // Navigation items
  const navItems = [
    { href: '#solutions', label: 'Solutions' },
    { href: '#cibles', label: 'Publics cibles' },
    { href: '#vision', label: 'Engagement' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={styles.header}>
      <div className="container">
        <nav className={styles.nav}>
          {/* Logo */}
          <div className={styles.logo}>
            <a href="#accueil">
              <img 
              src={LOGO} 
              alt="LOGO E-BIDDER.ai" />
            </a>
          </div>

          {/* Menu desktop */}
          <ul className={styles.navLinks}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>

          {/* Bouton de demande de démo (desktop) */}
          <div className={styles.desktopButtons}>
            <a href="#contact" className={styles.demoButton}>
              Essayer gratuitement
            </a>
          </div>

          {/* Bouton menu mobile */}
          <button 
            className={`${styles.menuToggle} ${menuOpen ? styles.open : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Menu mobile */}
          <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
            <ul className={styles.mobileNavLinks}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={handleLinkClick}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className={styles.mobileDemoButton} onClick={handleLinkClick}>
                  Demander une démo
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;