import React from 'react';
import styles from './Hero.module.css';
import Button from '../common/Button';
import { 
  RiRobotLine, 
  RiFlashlightLine, 
  RiFileListLine,
  RiArrowRightLine,
} from 'react-icons/ri';
import heroImage from '../../assets/images/hero.jpg'; // Import de l'image PNG

const Hero = () => {
  return (
    <section id="accueil" className={styles.hero}>
      <div className="container">
        <div className={styles.heroContent}>
          {/* Texte principal */}
          <div className={styles.heroText}>
            <h1>
  <span className={styles.whiteText}>L'IA qui révolutionne la </span>
  <span className={styles.highlight}>commande publique</span>
  <span className={styles.whiteText}> au Bénin</span>
</h1>
            
            <p className={styles.subtitle}>
              Ebidder.ai guide les acteurs de la commande publique étape par étape 
              dans la compréhension, l'application et l'optimisation des procédures 
              selon la réglementation en vigueur.
            </p>
            
            {/* Boutons d'action */}
            <div className={styles.heroButtons}>
              <Button variant="primary" size="large">
                Commencer maintenant <RiArrowRightLine className={styles.buttonIcon} />
              </Button>
              <Button variant="secondary" size="large">
                 Essayer gratuitement
              </Button>
            </div>
          </div>
          
          {/* Illustration / Image avec hero.png */}
          <div className={styles.heroImage}>
            <div className={styles.imageWrapper}>
              <img 
                src={heroImage}
                alt="Ebidder.ai - Intelligence artificielle pour la commande publique"
                className={styles.illustration}
              />
              
              {/* Badges flottants avec icônes */}
              <div className={`${styles.floatingBadge} ${styles.badge1}`}>
                <span className={styles.badgeIcon}>
                  <RiRobotLine />
                </span>
                <span>IA spécialisée</span>
              </div>
              
              <div className={`${styles.floatingBadge} ${styles.badge2}`}>
                <span className={styles.badgeIcon}>
                  <RiFlashlightLine />
                </span>
                <span>Analyse en temps réel</span>
              </div>
              
              <div className={`${styles.floatingBadge} ${styles.badge3}`}>
                <span className={styles.badgeIcon}>
                  <RiFileListLine />
                </span>
                <span>Conformité garantie</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Vague décorative en bas */}
      <div className={styles.wave}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path fill="#ffffff" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,170.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;