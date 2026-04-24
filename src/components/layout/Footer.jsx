import React from 'react';
import styles from './Footer.module.css';
import LOGO from '../../assets/images/LOGO FOND SOMBRE.png';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            {/* Logo */}
          <div className={styles.logo}>
            <a href="#accueil">
              <img 
              src={LOGO} 
              alt="LOGO E-BIDDER.ai" />
            </a>
          </div>
            <p>L'IA qui révolutionne la commande publique au Bénin</p>
          </div>
          <div className={styles.footerSection}>
            <h4>Liens rapides</h4>
            <ul>
              <li><a href="#accueil">Accueil</a></li>
              <li><a href="#solutions">Solutions</a></li>
              <li><a href="#cibles">Publics cibles</a></li>
              <li><a href="#vision">Engagement</a></li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4>Contact</h4>
            <p>ebidder8@gmail.com</p>
            <p>Cotonou, Bénin</p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2026 Ebidder.ai. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;