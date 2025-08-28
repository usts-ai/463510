import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiTwitter, FiLinkedin, FiGithub, FiArrowUp } from 'react-icons/fi';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-4">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] mr-3 flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">AppDeploy</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Solution professionnelle pour la gestion de vos projets de développement et leur mise en ligne.
            </p>
            <div className="flex space-x-3">
              {[FiFacebook, FiTwitter, FiLinkedin, FiGithub].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#007BFF] hover:text-white dark:hover:bg-[#40E0D0] dark:hover:text-gray-900 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Entreprise</h3>
            <ul className="space-y-2">
              {['À propos', 'Équipe', 'Carrières', 'Blog', 'Partenaires'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[#007BFF] dark:hover:text-[#40E0D0] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Links 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Ressources</h3>
            <ul className="space-y-2">
              {['Documentation', 'Guides', 'API', 'Statut', 'Tarifs', 'Témoignages'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[#007BFF] dark:hover:text-[#40E0D0] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Contactez-nous</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Inscrivez-vous à notre newsletter pour recevoir les dernières mises à jour.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-2 rounded-l-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-[#007BFF] dark:focus:ring-[#40E0D0]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#007BFF] dark:bg-[#40E0D0] text-white dark:text-gray-900 font-medium rounded-r-lg hover:bg-[#0056b3] dark:hover:bg-[#2cb5a5] transition-colors"
              >
                S'inscrire
              </button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AppDeploy. Tous droits réservés.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#007BFF] dark:hover:text-[#40E0D0]">
              Conditions d'utilisation
            </a>
            <span className="text-gray-400">•</span>
            <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#007BFF] dark:hover:text-[#40E0D0]">
              Politique de confidentialité
            </a>
            <span className="text-gray-400">•</span>
            <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#007BFF] dark:hover:text-[#40E0D0]">
              Cookies
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed right-6 bottom-6 h-12 w-12 rounded-full bg-[#007BFF] dark:bg-[#40E0D0] text-white dark:text-gray-900 shadow-lg flex items-center justify-center hover:bg-[#0056b3] dark:hover:bg-[#2cb5a5] transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FiArrowUp className="h-6 w-6" />
      </motion.button>
    </footer>
  );
};

export default Footer;
