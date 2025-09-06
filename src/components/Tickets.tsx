import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { tickets, events } from '../data/mockData';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaQrcode } from 'react-icons/fa';

const Tickets: React.FC = () => {
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);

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

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  };

  // Récupérer les détails de l'événement pour chaque billet
  const ticketsWithEventDetails = tickets.map(ticket => {
    const event = events.find(event => event.id === ticket.eventId);
    return {
      ...ticket,
      event
    };
  });

  const handleTicketClick = (ticketId: number) => {
    setSelectedTicket(ticketId);
  };

  const closeTicketDetails = () => {
    setSelectedTicket(null);
  };

  // Trouver le billet sélectionné avec ses détails d'événement
  const currentTicket = ticketsWithEventDetails.find(ticket => ticket.id === selectedTicket);

  return (
    <motion.div 
      className="pt-20 pb-24 px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h2 
        className="text-2xl font-bold text-gray-800 mb-6"
        variants={itemVariants}
      >
        Mes billets
      </motion.h2>

      {/* Liste des billets */}
      {ticketsWithEventDetails.length === 0 ? (
        <motion.div 
          className="bg-white rounded-xl shadow-md p-6 text-center"
          variants={itemVariants}
        >
          <p className="text-gray-600">Vous n'avez pas encore de billets.</p>
          <motion.button
            className="mt-4 px-6 py-2 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-full"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir les événements
          </motion.button>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {ticketsWithEventDetails.map((ticket) => (
            <motion.div
              key={ticket.id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
              variants={itemVariants}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
              onClick={() => handleTicketClick(ticket.id)}
            >
              <div className="flex">
                {ticket.event && (
                  <>
                    <div className="w-1/3 h-32 relative">
                      <img 
                        src={ticket.event.image} 
                        alt={ticket.event.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-0 left-0 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-3 py-1 rounded-br-lg">
                        {new Date(ticket.event.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                      </div>
                    </div>

                    <div className="p-4 flex-1">
                      <h3 className="font-bold">{ticket.event.title}</h3>
                      
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center text-xs text-gray-600">
                          <FaCalendarAlt className="mr-1 text-[#007BFF]" />
                          {new Date(ticket.event.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </div>
                        <div className="flex items-center text-xs text-gray-600">
                          <FaClock className="mr-1 text-[#007BFF]" />
                          {ticket.event.time}
                        </div>
                        <div className="flex items-center text-xs text-gray-600">
                          <FaMapMarkerAlt className="mr-1 text-[#007BFF]" />
                          {ticket.event.location}
                        </div>
                      </div>

                      <div className="mt-2 flex justify-between items-center">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          ticket.status === 'Valide' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {ticket.status}
                        </span>
                        <motion.button
                          className="text-xs text-[#007BFF] font-medium"
                          whileHover={{ scale: 1.05 }}
                        >
                          Voir détails
                        </motion.button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal détail du billet */}
      {selectedTicket !== null && currentTicket && currentTicket.event && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <motion.div 
            className="bg-white rounded-xl overflow-hidden w-full max-w-md"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="relative h-48">
              <img 
                src={currentTicket.event.image} 
                alt={currentTicket.event.title}
                className="w-full h-full object-cover"
              />
              <button 
                className="absolute top-2 right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md"
                onClick={closeTicketDetails}
              >
                <span className="text-gray-800">&times;</span>
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <h3 className="text-white text-xl font-bold">{currentTicket.event.title}</h3>
              </div>
            </div>

            <div className="p-5">
              <div className="space-y-2 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                  <FaCalendarAlt className="mr-2 text-[#007BFF]" />
                  {new Date(currentTicket.event.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FaClock className="mr-2 text-[#007BFF]" />
                  {currentTicket.event.time}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FaMapMarkerAlt className="mr-2 text-[#007BFF]" />
                  {currentTicket.event.location}
                </div>
              </div>

              <div className="border-t border-b border-gray-200 py-4 mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Numéro de billet:</span>
                  <span className="font-bold">#TIK-{currentTicket.id.toString().padStart(4, '0')}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Prix:</span>
                  <span className="font-bold">{currentTicket.price} €</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Date d'achat:</span>
                  <span className="font-bold">{new Date(currentTicket.purchaseDate).toLocaleDateString('fr-FR')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Statut:</span>
                  <span className={`font-bold ${
                    currentTicket.status === 'Valide' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {currentTicket.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <h4 className="font-semibold mb-3 flex items-center">
                  <FaQrcode className="mr-2 text-gray-700" />
                  Code d'accès
                </h4>
                <div className="bg-gray-100 p-4 rounded-lg">
                  <img 
                    src={currentTicket.qrCode} 
                    alt="QR Code" 
                    className="w-40 h-40 object-contain"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Présentez ce QR code à l'entrée de l'événement
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default Tickets;
