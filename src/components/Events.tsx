import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { events } from '../data/mockData';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaEuro, FaTicketAlt } from 'react-icons/fa';

const Events: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);
  const [isFiltering, setIsFiltering] = useState(false);
  const [ticketCount, setTicketCount] = useState(1);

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

  const handleEventClick = (eventId: number) => {
    setSelectedEvent(eventId);
  };

  const closeEventDetails = () => {
    setSelectedEvent(null);
    setTicketCount(1);
  };

  // Trouver l'événement sélectionné
  const currentEvent = events.find(event => event.id === selectedEvent);

  return (
    <motion.div 
      className="pt-20 pb-24 px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="flex justify-between items-center mb-6" variants={itemVariants}>
        <h2 className="text-2xl font-bold text-gray-800">Événements</h2>
        <motion.button 
          className={`px-4 py-2 rounded-full text-sm font-medium ${
            isFiltering 
              ? 'bg-[#007BFF] text-white' 
              : 'bg-gray-100 text-gray-700'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsFiltering(!isFiltering)}
        >
          {isFiltering ? 'Filtrer' : 'Filtres'}
        </motion.button>
      </motion.div>

      {/* Filtres (ne s'affiche que si isFiltering est true) */}
      {isFiltering && (
        <motion.div 
          className="bg-white rounded-xl shadow-sm mb-6 p-4"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-600 block mb-1">Date</label>
              <input 
                type="date" 
                className="w-full border border-gray-300 rounded-lg p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm text-gray-600 block mb-1">Type</label>
              <select className="w-full border border-gray-300 rounded-lg p-2 text-sm">
                <option>Tous</option>
                <option>Match</option>
                <option>Tournoi</option>
                <option>Entraînement</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <motion.button
              className="px-4 py-2 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-full text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Appliquer
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Liste des événements */}
      <div className="space-y-4">
        {events.map((event) => (
          <motion.div
            key={event.id}
            className="bg-white rounded-xl shadow-md overflow-hidden"
            variants={itemVariants}
            whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
            onClick={() => handleEventClick(event.id)}
          >
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 h-48 md:h-auto relative">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-0 left-0 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-3 py-1 rounded-br-lg">
                  {new Date(event.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                </div>
              </div>

              <div className="p-4 flex-1">
                <h3 className="text-xl font-bold">{event.title}</h3>
                
                <div className="mt-2 space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <FaCalendarAlt className="mr-2 text-[#007BFF]" />
                    {new Date(event.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FaClock className="mr-2 text-[#007BFF]" />
                    {event.time}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <FaMapMarkerAlt className="mr-2 text-[#007BFF]" />
                    {event.location}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <FaEuro className="mr-1 text-green-600" />
                    <span className="font-bold text-green-600">{event.price} €</span>
                  </div>

                  <div className="flex items-center text-sm">
                    <FaTicketAlt className="mr-1 text-gray-500" />
                    <span className="text-gray-600">
                      {event.ticketsAvailable - event.ticketsSold} places disponibles
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal détail événement */}
      {selectedEvent !== null && currentEvent && (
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
                src={currentEvent.image} 
                alt={currentEvent.title}
                className="w-full h-full object-cover"
              />
              <button 
                className="absolute top-2 right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md"
                onClick={closeEventDetails}
              >
                <span className="text-gray-800">&times;</span>
              </button>
            </div>

            <div className="p-5">
              <h3 className="text-xl font-bold mb-2">{currentEvent.title}</h3>
              <p className="text-gray-600 mb-4">{currentEvent.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <FaCalendarAlt className="mr-2 text-[#007BFF]" />
                  {new Date(currentEvent.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FaClock className="mr-2 text-[#007BFF]" />
                  {currentEvent.time}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FaMapMarkerAlt className="mr-2 text-[#007BFF]" />
                  {currentEvent.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <FaEuro className="mr-2 text-[#007BFF]" />
                  {currentEvent.price} € par billet
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium">Quantité de billets :</span>
                  <div className="flex items-center">
                    <motion.button
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                      onClick={() => ticketCount > 1 && setTicketCount(ticketCount - 1)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      -
                    </motion.button>
                    <span className="mx-4 font-bold">{ticketCount}</span>
                    <motion.button
                      className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
                      onClick={() => ticketCount < (currentEvent.ticketsAvailable - currentEvent.ticketsSold) && setTicketCount(ticketCount + 1)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      +
                    </motion.button>
                  </div>
                </div>
                <div className="flex justify-between items-center font-bold text-lg">
                  <span>Total :</span>
                  <span className="text-green-600">{(currentEvent.price * ticketCount).toFixed(2)} €</span>
                </div>
              </div>

              <motion.button
                className="w-full py-3 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-lg font-bold"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Acheter
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default Events;
