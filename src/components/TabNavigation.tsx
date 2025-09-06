import React from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaCalendarAlt, FaTicketAlt, FaHandHoldingUsd, FaUser } from 'react-icons/fa';

interface TabNavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: FaHome, label: 'Accueil' },
    { id: 'events', icon: FaCalendarAlt, label: 'Événements' },
    { id: 'tickets', icon: FaTicketAlt, label: 'Billetterie' },
    { id: 'donations', icon: FaHandHoldingUsd, label: 'Cagnottes' },
    { id: 'profile', icon: FaUser, label: 'Profil' }
  ];

  return (
    <motion.div 
      className="fixed bottom-0 w-full bg-white shadow-lg z-40 border-t border-gray-200"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div className="flex justify-around items-center h-16">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          
          return (
            <motion.button
              key={tab.id}
              className={`flex flex-col items-center justify-center w-full h-full ${
                isActive ? 'text-[#007BFF]' : 'text-gray-500'
              }`}
              onClick={() => setActiveTab(tab.id)}
              whileTap={{ scale: 0.9 }}
            >
              <div className="relative">
                <Icon className="text-xl mb-1" />
                {isActive && (
                  <motion.div
                    className="absolute -inset-1 bg-blue-100 rounded-full -z-10"
                    layoutId="tabIndicator"
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
              </div>
              <span className="text-xs font-medium">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>
      
      {/* Indicateur pour éviter le contenu caché sous la barre de navigation */}
      <div className="h-16 w-full hidden" />
    </motion.div>
  );
};

export default TabNavigation;
