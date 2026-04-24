import React from 'react';
import styles from './Vision.module.css';
import {
  RiEyeLine,
  RiFocusLine,
  RiFlagLine,
  RiEarthLine,
} from 'react-icons/ri';
import { FaGlobeAfrica } from 'react-icons/fa';

const Vision = () => {
  const visionItems = [
    {
      id: 1,
      title: "Notre vision",
      icon: <RiEyeLine />,
      text: "Devenir la référence africaine de l’assistance intelligente dans la commande publique.",
    },
    {
      id: 2,
      title: "Notre mission",
      icon: <RiFocusLine />,
      text: "Aider chaque acteur à éviter les erreurs et à prendre des décisions rapides et conformes.",
    },
    {
      id: 3,
      title: "Notre objectif",
      icon: <RiFlagLine />,
      text: "Déployer une solution simple, efficace et adaptée à grande échelle, en commençant par le Bénin.",
    },
  ];

  return (
    <section id="vision" className={styles.vision}>
      <div className="container">
        {/* En-tête de section */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Engagement</span>
          <h2>Une ambition claire pour l’Afrique</h2>
          <p className={styles.sectionSubtitle}>
            Ebidder.ai place l’innovation au service de la commande publique
            pour un impact concret et durable.
          </p>
        </div>

        {/* Grille des 3 cartes (vision, mission, objectif) */}
        <div className={styles.visionGrid}>
          {visionItems.map((item) => (
            <div key={item.id} className={styles.visionCard}>
              <div className={styles.cardIcon}>{item.icon}</div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.text}</p>
            </div>
          ))}
        </div>

        {/* Section innovation (panafricaine) */}
        <div className={styles.innovation}>
          <div className={styles.innovationContent}>
            <h3>
              <RiEarthLine className={styles.innovationIcon} />
              Une vision panafricaine
            </h3>
            <p>
              À terme, Ebidder.ai ambitionne de devenir la référence en matière
              d'intelligence artificielle pour la commande publique dans toute
              l'Afrique de l'Ouest, en s'adaptant aux spécificités légales et
              culturelles de chaque pays.
            </p>
          </div>
          <div className={styles.innovationIllustration}>
            <div className={styles.mapPlaceholder}>
              <FaGlobeAfrica className={styles.mapIcon} />
              <span>Afrique de l'Ouest</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;