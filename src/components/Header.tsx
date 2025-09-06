import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaUser, FaTicketAlt, FaCalendarAlt, FaHome } from 'react-icons/fa';
import { currentUser, notifications } from '../data/mockData';

const Header: React.FC = () => {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const unreadNotifications = notifications.filter(notif => !notif.read).length;

  const headerVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      } 
    }
  };

  const notificationVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      } 
    }
  };

  return (
    <motion.header 
      className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white py-4 px-4 fixed w-full top-0 z-50 shadow-lg"
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <motion.div 
            whileHover={{ scale: 1.1 }} 
            whileTap={{ scale: 0.9 }}
          >
            <FaHome className="text-2xl mr-2" />
          </motion.div>
          <h1 className="text-xl font-bold hidden md:block">Club Sportif Connect</h1>
          <h1 className="text-xl font-bold md:hidden">CS Connect</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <button 
              className="p-2" 
              onClick={() => {
                setIsNotificationOpen(!isNotificationOpen);
                if (isProfileOpen) setIsProfileOpen(false);
              }}
            >
              <FaBell className="text-xl" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </button>
            
            {isNotificationOpen && (
              <motion.div 
                className="absolute right-0 mt-2 w-80 bg-white text-gray-800 rounded-lg shadow-xl overflow-hidden z-10"
                variants={notificationVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="p-3 bg-[#007BFF] text-white font-semibold flex justify-between">
                  <span>Notifications</span>
                  <span className="text-sm">{unreadNotifications} non lues</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`p-3 border-b ${!notif.read ? 'bg-blue-50' : ''} hover:bg-gray-100`}
                    >
                      <div className="flex items-start">
                        {notif.type === 'event' && <FaCalendarAlt className="text-[#007BFF] mt-1 mr-2" />}
                        {notif.type === 'license' && <FaUser className="text-[#40E0D0] mt-1 mr-2" />}
                        {notif.type === 'fund' && <FaTicketAlt className="text-[#7B1FA2] mt-1 mr-2" />}
                        <div>
                          <h4 className="font-medium">{notif.title}</h4>
                          <p className="text-sm text-gray-600">{notif.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{notif.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2 bg-gray-100 text-center">
                  <button className="text-[#007BFF] hover:underline text-sm font-medium">
                    Voir toutes les notifications
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
          
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <button 
              className="flex items-center" 
              onClick={() => {
                setIsProfileOpen(!isProfileOpen);
                if (isNotificationOpen) setIsNotificationOpen(false);
              }}
            >
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name}
                className="w-8 h-8 rounded-full object-cover border-2 border-white"
              />
            </button>
            
            {isProfileOpen && (
              <motion.div 
                className="absolute right-0 mt-2 w-60 bg-white text-gray-800 rounded-lg shadow-xl overflow-hidden z-10"
                variants={notificationVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="p-4 border-b">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={currentUser.avatar} 
                      alt={currentUser.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#007BFF]"
                    />
                    <div>
                      <h4 className="font-semibold">{currentUser.name}</h4>
                      <p className="text-sm text-gray-600">{currentUser.email}</p>
                    </div>
                  </div>
                </div>
                <div className="p-2">
                  <button className="w-full text-left p-2 hover:bg-gray-100 rounded flex items-center">
                    <FaUser className="mr-2" /> Mon profil
                  </button>
                  <button className="w-full text-left p-2 hover:bg-gray-100 rounded flex items-center">
                    <FaTicketAlt className="mr-2" /> Mes billets
                  </button>
                  <button className="w-full text-left p-2 hover:bg-gray-100 rounded flex items-center">
                    <FaCalendarAlt className="mr-2" /> Mes événements
                  </button>
                </div>
                <div className="p-2 bg-gray-100">
                  <button className="w-full p-2 text-red-600 hover:bg-gray-200 rounded text-sm font-medium">
                    Déconnexion
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
