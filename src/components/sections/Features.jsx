import React from 'react';
import styles from './Features.module.css';
import { 
  RiRobotLine, 
  RiBarChartLine, 
  RiFlashlightLine, 
  RiShieldLine,
  RiCheckLine
} from 'react-icons/ri';

const Features = () => {
  const features = [
    {
      id: 1,
      icon: <RiRobotLine />,
      title: "IA Spécialisée",
      description: "Une intelligence artificielle dédiée à la commande publique, formée sur les réglementations et procédures du Bénin.",
      details: [
        "Compréhension des textes de loi",
        "Interprétation des articles du code",
        "Mise à jour automatique des réglementations"
      ]
    },
    {
      id: 2,
      icon: <RiBarChartLine />,
      title: "Analyse Intelligente",
      description: "Analyse et définit les étapes à suivre pour chaque procédure dans les marchés publics et partenariats public-privé.",
      details: [
        "Analyse des différentes procédures",
        "Définitions des étapes de mise en œuvre",
        "Vérification de conformité en temps réel"
      ]
    },
    {
      id: 3,
      icon: <RiFlashlightLine />,
      title: "Optimisation des Procédures",
      description: "Identifie les erreurs et insuffisances pour optimiser vos dossiers et garantir leur conformité.",
      details: [
        "Explication rapide et conforme",
        "Correction automatique des erreurs",
        "Suggestion d'amélioration"
      ]
    },
    {
      id: 4,
      icon: <RiShieldLine />,
      title: "Conformité Légale",
      description: "Garantit que chaque étape respecte scrupuleusement la réglementation en vigueur dans chaque pays.",
      details: [
        "Vérification article par article",
        "Conformité avec le code des marchés",
        "Historique des modifications légales"
      ]
    }
  ];

  return (
    <section id="solutions" className={styles.features}>
      <div className="container">
        {/* En-tête de section */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Solutions</span>
          <h2>Une IA conçue pour la commande publique</h2>
          <p className={styles.sectionSubtitle}>
            Découvrez comment Ebidder.ai transforme la gestion des marchés publics 
            grâce à l'intelligence artificielle
          </p>
        </div>

        {/* Grille des fonctionnalités */}
        <div className={styles.featuresGrid}>
          {features.map((feature) => (
            <div key={feature.id} className={styles.featureCard}>
              <div className={styles.cardHeader}>
                <div className={styles.iconWrapper}>
                  <span className={styles.icon}>{feature.icon}</span>
                </div>
                <h3>{feature.title}</h3>
              </div>
              
              <p className={styles.featureDescription}>
                {feature.description}
              </p>
              
              <ul className={styles.featureDetails}>
                {feature.details.map((detail, index) => (
                  <li key={index}>
                    <RiCheckLine className={styles.checkIcon} />
                    {detail}
                  </li>
                ))}
              </ul>
              
              <div className={styles.cardFooter}>
                <a href="#contact" className={styles.learnMore}>
                  En savoir plus →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Statistiques supplémentaires */}
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>98%</span>
            <span className={styles.statLabel}>de conformité garantie</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>24/7</span>
            <span className={styles.statLabel}>Support IA disponible</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>100+</span>
            <span className={styles.statLabel}>Procédures analysées</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>50+</span>
            <span className={styles.statLabel}>Clients</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;