import React, { useState } from 'react';
import styles from './CTA.module.css';
import Button from '../common/Button';
import { 
  FaLinkedin, 
  FaFacebook, 
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCheckCircle
} from 'react-icons/fa';
import { MdNotifications } from 'react-icons/md';
import { BsCalendarCheck, BsChatDots } from 'react-icons/bs';

const CTA = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici vous ajouterez la logique d'envoi du formulaire
    console.log('Email soumis:', email);
    setIsSubmitted(true);
    setEmail('');
    
    // Réinitialiser le message après 5 secondes
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className={styles.cta}>
      {/* Éléments décoratifs */}
      <div className={styles.decorativeCircle1}></div>
      <div className={styles.decorativeCircle2}></div>
      <div className={styles.decorativeCircle3}></div>
      
      <div className="container">
        <div className={styles.ctaContent}>
          {/* En-tête */}
          <div className={styles.ctaHeader}>
            <span className={styles.ctaTag}>Prêt à commencer ?</span>
            <h2>Transformez votre gestion des marchés publics dès aujourd'hui</h2>
            <p className={styles.ctaSubtitle}>
              Rejoignez les acteurs de la commande publique qui utilisent déjà Ebidder.ai 
              pour optimiser leurs procédures et garantir leurs conformités.
            </p>
          </div>

          {/* Options de contact */}
          <div className={styles.ctaOptions}>
            {/* Carte Démo */}
            <div className={styles.optionCard}>
              <div className={styles.optionIcon}>
                <BsCalendarCheck />
              </div>
              <h3>Essayer gratuitement</h3>
              <p>Découvrez comment Ebidder.ai peut transformer votre quotidien</p>
              <Button variant="primary" size="large">
                Essayer gratuitement
              </Button>
            </div>

            {/* Carte Newsletter */}
            <div className={styles.optionCard}>
              <div className={styles.optionIcon}>
                <MdNotifications />
              </div>
              <h3>Restez informé</h3>
              <p>Recevez nos actualités et conseils sur la commande publique</p>
              
              <form onSubmit={handleSubmit} className={styles.newsletterForm}>
                <div className={styles.inputGroup}>
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={styles.emailInput}
                  />
                  <button type="submit" className={styles.submitButton}>
                    S'abonner
                  </button>
                </div>
                {isSubmitted && (
                  <div className={styles.successMessage}>
                    <FaCheckCircle /> Merci ! Vous êtes maintenant abonné.
                  </div>
                )}
              </form>
            </div>

            {/* Carte Contact */}
            <div className={styles.optionCard}>
              <div className={styles.optionIcon}>
                <BsChatDots />
              </div>
              <h3>Contactez-nous</h3>
              <p>Une question ? Notre équipe est là pour vous répondre</p>
              <div className={styles.contactInfo}>
                <div className={styles.contactItem}>
                  <FaEnvelope className={styles.contactIcon} />
                  <a href="mailto:ebidder8@gmail.com">ebidder8@gmail.com</a>
                </div>
                <div className={styles.contactItem}>
                  <FaPhone className={styles.contactIcon} />
                  <a href="tel:+2290144118989">+229 01 44 11 89 89</a>
                </div>
                <div className={styles.contactItem}>
                  <FaMapMarkerAlt className={styles.contactIcon} />
                  <span>Cotonou, Bénin</span>
                </div>
              </div>
            </div>
          </div>

          {/* Avantages clés */}
          <div className={styles.benefits}>
            <div className={styles.benefitItem}>
              <FaCheckCircle className={styles.benefitIcon} />
              <span>Réponse sous 24h</span>
            </div>
            <div className={styles.benefitItem}>
              <FaCheckCircle className={styles.benefitIcon} />
              <span>Accompagnement personnalisé</span>
            </div>
            <div className={styles.benefitItem}>
              <FaCheckCircle className={styles.benefitIcon} />
              <span>Formation incluse</span>
            </div>
            <div className={styles.benefitItem}>
              <FaCheckCircle className={styles.benefitIcon} />
              <span>Support prioritaire</span>
            </div>
          </div>

          {/* Réseaux sociaux */}
          <div className={styles.social}>
            <p>Suivez-nous sur les réseaux sociaux</p>
            <div className={styles.socialIcons}>
              <a 
                href="https://www.linkedin.com/company/ebidder/" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a 
                href="https://www.facebook.com/share/1C7ZCD9m3A/" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;