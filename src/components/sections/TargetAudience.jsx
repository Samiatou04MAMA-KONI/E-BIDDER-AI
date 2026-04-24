import React from 'react';
import styles from './TargetAudience.module.css';
import { 
  RiGovernmentLine, 
  RiBuildingLine, 
  RiGroupLine,
  RiCheckLine,
  RiLightbulbLine,
  RiDoubleQuotesL,
  RiArrowRightLine
} from 'react-icons/ri';
import { FaGavel } from 'react-icons/fa';

// Import des images de profil (placez vos propres images dans le dossier assets)
import profile1 from '../../assets/images/testimonials/profile1.jpg';
import profile2 from '../../assets/images/testimonials/profile2.jpg';
import profile3 from '../../assets/images/testimonials/profile3.jpg';
import profile4 from '../../assets/images/testimonials/profile4.jpg';

const TargetAudience = () => {
  const audiences = [
    {
      id: 1,
      title: "Administration Publique",
      icon: <RiGovernmentLine />,
      color: "#1A7EFD",
      description: "Les agents publics sont les utilisateurs les plus naturels de la plateforme ",
      users: [
        "Agents des Ministères, des  Institutions, des Agences ou Sociétés d'État",
        "Agents des collectivités locales",
        "Tout agent de passation, de contrôle, de règlement, d'approbation et de régulation des marchés publics",
        "Membres des commissions d'ouverture et d'évaluation",
        "Contrôleurs, directeurs techniques ou responsables à divers niveaux",
        "institutions financières (banques, micro-finance etc..)"
      ],
      benefits: [
        "Comprendre les procédures en vigueur",
        "Vérifier les articles du code",
        "Suivre les étapes conformément aux lois",
        "Garantir la conformité légale",
        "Evaluer rapidement les risques des marchés publics pour faciliter  les décisions de crédits."
      ],
      useCase: "Ils utilisent la plateforme pour comprendre les procédures, vérifier les articles du code et suivre les étapes conformément aux lois et règlements."
    },
    {
      id: 2,
      title: "Entreprises & Soumissionnaires",
      icon: <RiBuildingLine />,
      color: "#1A7EFD",
      description: "Acteurs privés participant aux marchés publics",
      users: [
        "Entrepreneurs",
        "Fournisseurs",
        "Prestataires de services",
        "MPME (Micros, Petites et Moyennes Entreprises)",
        "Entreprises de BTP"
      ],
      benefits: [
        "S'informer sur le montage conforme des offres",
        "Apprendre à éviter les erreurs courantes ",
        "comprendre les règles des marchés publics",
        "optimiser leurs chances de succès"
      ],
      useCase: "Elles utilisent Ebidder.ai pour comprendre les règles des marchés publics, préparer leurs dossiers de soumission et éviter les erreurs."
    },
    {
      id: 3,
      title: "Professionnels des Marchés Publics",
      icon: <FaGavel />,
      color: "#1A7EFD",
      description: "Experts et conseillers en commande publique",
      users: [
        "Consultants en marchés publics",
        "Cabinets de conseil",
        "Juristes spécialisés",
        "Auditeurs",
        "Étudiants en administration publique"
      ],
      benefits: [
        "Vérifier les règles en vigueur",
        "Préparer des missions de conseil et d'audit",
        "Analyser les procédures",
        "Former et sensibiliser"
      ],
      useCase: "Ils utilisent la plateforme pour vérifier les règles, préparer des missions et analyser les procédures."
    }
  ];

  // Données des témoignages
  const testimonials = [
    {
      id: 1,
      name: "Mme Aïssata Diallo",
      role: "Directrice des Marchés Publics, Ministère de l'Économie",
      content: "Ebidder.ai a révolutionné notre manière de gérer les appels d'offres. L'IA nous guide avec précision, réduisant les erreurs et garantissant une conformité totale. Un outil indispensable pour toute administration.",
      image: profile1
    },
    {
      id: 2,
      name: "M. Jean-Baptiste Koffi",
      role: "CEO, Groupe BTP Bénin",
      content: "Grâce à Ebidder.ai, nous avons remporté 3 marchés publics en 6 mois. La plateforme nous aide à comprendre les règles et à préparer des offres solides. Gain de temps et de sérénité.",
      image: profile2
    },
    {
      id: 3,
      name: "Dr. Amara Koné",
      role: "Consultant en Marchés Publics",
      content: "En tant que conseiller, j'utilise Ebidder.ai pour auditer les dossiers et former mes clients. L'IA est un partenaire fiable qui maîtrise parfaitement le code des marchés publics.",
      image: profile3
    },
    {
      id: 4,
      name: "Mme Fatoumata Traoré",
      role: "Responsable Achats, Société Nationale d'Électricité",
      content: "La conformité est notre priorité. Ebidder.ai nous permet de vérifier chaque étape en quelques clics. Les gains d'efficacité sont impressionnants. Je recommande vivement !",
      image: profile4
    }
  ];

  return (
    <section id="cibles" className={styles.targetAudience}>
      <div className="container">
        {/* En-tête de section */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Publics cibles</span>
          <h2>Pour qui est conçu Ebidder.ai ?</h2>
          <p className={styles.sectionSubtitle}>
            Une solution adaptée à tous les acteurs de la commande publique, 
            du secteur public au secteur privé
          </p>
        </div>

        {/* Cartes des publics cibles */}
        <div className={styles.audienceGrid}>
          {audiences.map((audience) => (
            <div key={audience.id} className={styles.audienceCard}>
              {/* En-tête avec couleur dynamique */}
              <div 
                className={styles.cardHeader}
                style={{ backgroundColor: audience.color }}
              >
                <span className={styles.cardIcon}>{audience.icon}</span>
                <h3>{audience.title}</h3>
                <p className={styles.cardDescription}>{audience.description}</p>
              </div>

              {/* Contenu de la carte */}
              <div className={styles.cardContent}>
                {/* Utilisateurs */}
                <div className={styles.cardSection}>
                  <h4>
                    <RiGroupLine className={styles.sectionIcon} />
                    Utilisateurs types
                  </h4>
                  <ul className={styles.userList}>
                    {audience.users.map((user, index) => (
                      <li key={index}>
                        <span className={styles.bullet}>•</span>
                        {user}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bénéfices */}
                <div className={styles.cardSection}>
                  <h4>
                    <RiCheckLine className={styles.sectionIcon} />
                    Bénéfices clés
                  </h4>
                  <ul className={styles.benefitsList}>
                    {audience.benefits.map((benefit, index) => (
                      <li key={index}>
                        <RiCheckLine className={styles.checkIcon} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cas d'usage */}
                <div className={styles.cardSection}>
                  <h4>
                    <RiLightbulbLine className={styles.sectionIcon} />
                    Cas d'usage
                  </h4>
                  <p className={styles.useCase}>{audience.useCase}</p>
                </div>

                {/* Bouton d'action */}
                <div className={styles.cardFooter}>
                  <a 
                    href="#contact" 
                    className={styles.learnMore}
                    style={{ color: audience.color }}
                  >
                    En savoir plus pour ce public 
                    <RiArrowRightLine className={styles.arrowIcon} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section des témoignages (4 avis) */}
        <div className={styles.testimonialsSection}>
          <div className={styles.testimonialsHeader}>
            <h3>Ils nous font confiance</h3>
            <p>Découvrez ce que nos utilisateurs pensent d'Ebidder.ai</p>
          </div>
          <div className={styles.testimonialsGrid}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className={styles.testimonialCard}>
                <div className={styles.testimonialImage}>
                  <img src={testimonial.image} alt={testimonial.name} />
                </div>
                <div className={styles.testimonialContent}>
                  <RiDoubleQuotesL className={styles.quoteIconSmall} />
                  <p className={styles.testimonialText}>"{testimonial.content}"</p>
                  <div className={styles.testimonialAuthor}>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;