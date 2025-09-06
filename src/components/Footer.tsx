import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  const iconVariants = {
    hover: { 
      scale: 1.2,
      rotate: 5,
      transition: { 
        type: "spring", 
        stiffness: 400,
        damping: 10
      } 
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({ 
      opacity: 1, 
      y: 0, 
      transition: { 
        delay: custom * 0.2,
        duration: 0.5 
      } 
    })
  };

  return (
    <footer className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white pt-8 pb-4">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            custom={0}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4">Club Sportif Connect</h3>
            <p className="text-sm">
              Votre plateforme complète pour la gestion de votre club sportif.
              Billetterie, licences, sponsors et cagnottes, tout en un seul endroit.
            </p>
            <div className="flex space-x-4 mt-4">
              <motion.a 
                href="#" 
                variants={iconVariants} 
                whileHover="hover"
                className="hover:text-blue-200"
              >
                <FaFacebook size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                variants={iconVariants} 
                whileHover="hover"
                className="hover:text-blue-200"
              >
                <FaTwitter size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                variants={iconVariants} 
                whileHover="hover"
                className="hover:text-blue-200"
              >
                <FaInstagram size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                variants={iconVariants} 
                whileHover="hover"
                className="hover:text-blue-200"
              >
                <FaYoutube size={20} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            custom={1}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <motion.a 
                  href="#" 
                  className="text-sm hover:text-blue-200 hover:underline"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  Accueil
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-sm hover:text-blue-200 hover:underline"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  Événements
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-sm hover:text-blue-200 hover:underline"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  Billetterie
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-sm hover:text-blue-200 hover:underline"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  Cagnottes
                </motion.a>
              </li>
              <li>
                <motion.a 
                  href="#" 
                  className="text-sm hover:text-blue-200 hover:underline"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  Sponsors
                </motion.a>
              </li>
            </ul>
          </motion.div>

          <motion.div 
            custom={2}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <address className="not-italic text-sm">
              <p className="mb-2">123 Rue du Sport</p>
              <p className="mb-2">75001 Paris, France</p>
              <p className="mb-2">Tél : 01 23 45 67 89</p>
              <motion.a 
                href="mailto:contact@clubsportifconnect.fr" 
                className="flex items-center hover:text-blue-200 hover:underline"
                whileHover={{ x: 5 }}
              >
                <FaEnvelope className="mr-2" /> 
                contact@clubsportifconnect.fr
              </motion.a>
            </address>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-blue-300 mt-8 pt-4 text-center text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { delay: 0.6 } }}
          viewport={{ once: true }}
        >
          <p>&copy; 2025 Club Sportif Connect. Tous droits réservés.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
