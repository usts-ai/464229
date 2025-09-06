import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { currentUser, licenses, tickets } from '../data/mockData';
import { FaIdCard, FaTicketAlt, FaHistory, FaCog, FaSignOutAlt, FaCamera } from 'react-icons/fa';

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('info');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  // Trouver la licence de l'utilisateur actuel
  const userLicense = licenses.find(license => license.id === currentUser.licenseId);

  // Trouver les billets de l'utilisateur
  const userTickets = tickets.filter(ticket => ticket.userId === currentUser.id);

  const renderContent = () => {
    switch (activeTab) {
      case 'info':
        return (
          <motion.div 
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="bg-white rounded-xl shadow-md p-5"
              variants={itemVariants}
            >
              <h3 className="text-lg font-semibold mb-4">Informations personnelles</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Nom complet</p>
                  <p className="font-medium">{currentUser.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">{currentUser.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Type de membre</p>
                  <p className="font-medium capitalize">{currentUser.role}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Membre depuis</p>
                  <p className="font-medium">{new Date(currentUser.memberSince).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="pt-3 flex justify-end">
                  <motion.button
                    className="text-[#007BFF] font-medium text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Modifier mes informations
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {userLicense && (
              <motion.div 
                className="bg-white rounded-xl shadow-md p-5"
                variants={itemVariants}
              >
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <FaIdCard className="mr-2 text-[#007BFF]" />
                  Ma licence
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Numéro de licence</p>
                    <p className="font-medium">LIC-{userLicense.id.toString().padStart(6, '0')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Type</p>
                    <p className="font-medium">{userLicense.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Catégorie</p>
                    <p className="font-medium">{userLicense.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date d'expiration</p>
                    <p className={`font-medium ${
                      userLicense.isValid ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {new Date(userLicense.expiryDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">État</p>
                    <p className={`font-medium ${
                      userLicense.isValid ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {userLicense.isValid ? 'Valide' : 'Expiré'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Statut de paiement</p>
                    <p className="font-medium">{userLicense.paymentStatus}</p>
                  </div>
                  <div className="pt-3 flex justify-end">
                    <motion.button
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        userLicense.isValid 
                          ? 'text-[#007BFF] border border-[#007BFF]' 
                          : 'bg-[#007BFF] text-white'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {userLicense.isValid ? 'Voir les détails' : 'Renouveler ma licence'}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        );
      case 'tickets':
        return (
          <motion.div 
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="bg-white rounded-xl shadow-md p-5"
              variants={itemVariants}
            >
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <FaTicketAlt className="mr-2 text-[#007BFF]" />
                Mes billets
              </h3>
              {userTickets.length > 0 ? (
                <div className="space-y-4">
                  {userTickets.map((ticket) => (
                    <div key={ticket.id} className="border border-gray-200 rounded-lg p-3 flex justify-between items-center">
                      <div>
                        <p className="font-medium">Billet #{ticket.id}</p>
                        <p className="text-sm text-gray-500">Acheté le: {new Date(ticket.purchaseDate).toLocaleDateString('fr-FR')}</p>
                      </div>
                      <div className={`text-sm px-3 py-1 rounded-full ${
                        ticket.status === 'Valide' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {ticket.status}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-gray-500">Vous n'avez pas encore de billets</p>
                  <motion.button
                    className="mt-3 px-4 py-2 bg-[#007BFF] text-white rounded-full text-sm"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Voir les événements
                  </motion.button>
                </div>
              )}
            </motion.div>
          </motion.div>
        );
      case 'history':
        return (
          <motion.div 
            className="bg-white rounded-xl shadow-md p-5"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <FaHistory className="mr-2 text-[#007BFF]" />
              Historique
            </h3>
            <div className="space-y-4">
              <div className="relative border-l-2 border-[#007BFF] pl-4 pb-4">
                <div className="absolute -left-1.5 top-0 h-3 w-3 rounded-full bg-[#007BFF]"></div>
                <p className="font-medium">Achat de billet</p>
                <p className="text-sm text-gray-500">15 septembre 2025</p>
                <p className="text-sm mt-1">Vous avez acheté un billet pour l'événement "Match de gala"</p>
              </div>
              <div className="relative border-l-2 border-[#007BFF] pl-4 pb-4">
                <div className="absolute -left-1.5 top-0 h-3 w-3 rounded-full bg-[#007BFF]"></div>
                <p className="font-medium">Renouvellement de licence</p>
                <p className="text-sm text-gray-500">10 septembre 2025</p>
                <p className="text-sm mt-1">Votre licence a été renouvelée pour l'année 2025-2026</p>
              </div>
              <div className="relative border-l-2 border-[#007BFF] pl-4 pb-4">
                <div className="absolute -left-1.5 top-0 h-3 w-3 rounded-full bg-[#007BFF]"></div>
                <p className="font-medium">Donation à un projet</p>
                <p className="text-sm text-gray-500">5 septembre 2025</p>
                <p className="text-sm mt-1">Vous avez contribué 50€ au projet "Rénovation des vestiaires"</p>
              </div>
              <div className="relative border-l-2 border-[#007BFF] pl-4">
                <div className="absolute -left-1.5 top-0 h-3 w-3 rounded-full bg-[#007BFF]"></div>
                <p className="font-medium">Participation à un événement</p>
                <p className="text-sm text-gray-500">28 août 2025</p>
                <p className="text-sm mt-1">Vous avez participé au "Tournoi juniors"</p>
              </div>
            </div>
          </motion.div>
        );
      case 'settings':
        return (
          <motion.div 
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="bg-white rounded-xl shadow-md p-5"
              variants={itemVariants}
            >
              <h3 className="text-lg font-semibold mb-4">Paramètres de compte</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-medium mb-2">Notifications</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Événements</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-blue-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#007BFF]"></div>
                    </label>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Rappels de licence</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-blue-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#007BFF]"></div>
                    </label>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Projets de cagnotte</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" value="" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-blue-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#007BFF]"></div>
                    </label>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-white rounded-xl shadow-md p-5"
              variants={itemVariants}
            >
              <h3 className="text-lg font-semibold mb-4">Confidentialité et sécurité</h3>
              <div className="space-y-4">
                <motion.button
                  className="w-full text-left py-2 border-b border-gray-100 flex justify-between items-center"
                  whileHover={{ x: 5 }}
                >
                  <span>Changer le mot de passe</span>
                  <span className="text-gray-400">›</span>
                </motion.button>
                <motion.button
                  className="w-full text-left py-2 border-b border-gray-100 flex justify-between items-center"
                  whileHover={{ x: 5 }}
                >
                  <span>Paramètres de confidentialité</span>
                  <span className="text-gray-400">›</span>
                </motion.button>
                <motion.button
                  className="w-full text-left py-2 border-b border-gray-100 flex justify-between items-center"
                  whileHover={{ x: 5 }}
                >
                  <span>Gérer les données personnelles</span>
                  <span className="text-gray-400">›</span>
                </motion.button>
              </div>
            </motion.div>

            <motion.button
              className="w-full py-3 bg-red-50 text-red-600 rounded-lg font-medium flex justify-center items-center"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaSignOutAlt className="mr-2" />
              Déconnexion
            </motion.button>
          </motion.div>
        );
      default:
        return null;
    }
  };

  const tabs = [
    { id: 'info', label: 'Profil' },
    { id: 'tickets', label: 'Billets' },
    { id: 'history', label: 'Historique' },
    { id: 'settings', label: 'Paramètres' }
  ];

  return (
    <motion.div 
      className="pt-20 pb-24 px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div 
        className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-xl p-5 text-white mb-6 relative overflow-hidden"
        variants={itemVariants}
      >
        <div className="flex items-center">
          <div className="relative">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name}
              className="w-20 h-20 rounded-full border-4 border-white object-cover"
            />
            <motion.button
              className="absolute bottom-0 right-0 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md text-[#007BFF]"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaCamera size={14} />
            </motion.button>
          </div>
          <div className="ml-4">
            <h2 className="text-2xl font-bold">{currentUser.name}</h2>
            <p className="opacity-90">{currentUser.email}</p>
          </div>
        </div>
        
        {/* Cercles décoratifs */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-white opacity-10"></div>
        <div className="absolute -top-5 -right-5 w-16 h-16 rounded-full bg-white opacity-10"></div>
      </motion.div>

      <motion.div 
        className="bg-white rounded-xl shadow-md mb-6 overflow-hidden"
        variants={itemVariants}
      >
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`flex-1 py-3 text-center ${
                activeTab === tab.id 
                  ? 'text-[#007BFF] border-b-2 border-[#007BFF] font-medium' 
                  : 'text-gray-500'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </motion.div>

      {renderContent()}
    </motion.div>
  );
};

export default Profile;
