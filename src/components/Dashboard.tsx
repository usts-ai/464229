import React from 'react';
import { motion } from 'framer-motion';
import { Line, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { clubStats, events, membershipData, revenueData, membershipDistribution, fundProjects } from '../data/mockData';
import { FaCalendarCheck, FaUsers, FaMoneyBillWave, FaHandshake, FaTicketAlt, FaProjectDiagram } from 'react-icons/fa';

// Enregistrement des composants nécessaires pour Chart.js
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend);

const Dashboard: React.FC = () => {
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

  const statItems = [
    { icon: FaUsers, label: 'Membres', value: clubStats.members, color: 'bg-blue-500' },
    { icon: FaMoneyBillWave, label: 'Revenus', value: `${clubStats.revenue}€`, color: 'bg-green-500' },
    { icon: FaCalendarCheck, label: 'Événements', value: clubStats.eventsThisYear, color: 'bg-yellow-500' },
    { icon: FaHandshake, label: 'Sponsors', value: clubStats.sponsorships, color: 'bg-purple-500' },
    { icon: FaTicketAlt, label: 'Billets vendus', value: clubStats.ticketsSold, color: 'bg-red-500' },
    { icon: FaProjectDiagram, label: 'Projets actifs', value: clubStats.activeProjects, color: 'bg-indigo-500' },
  ];

  // Options communes pour les graphiques
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: false,
      },
    },
  };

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
        Tableau de bord
      </motion.h2>

      {/* Statistiques rapides */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8"
        variants={itemVariants}
      >
        {statItems.map((item, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center"
            whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center text-white mb-2`}>
              <item.icon />
            </div>
            <h3 className="font-bold text-2xl">{item.value}</h3>
            <p className="text-gray-600 text-sm">{item.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Graphiques */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
        variants={itemVariants}
      >
        <motion.div 
          className="bg-white rounded-xl shadow-md p-4"
          whileHover={{ boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
        >
          <h3 className="text-lg font-semibold mb-4">Évolution des adhésions</h3>
          <div className="h-64">
            <Line data={membershipData} options={chartOptions} />
          </div>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-md p-4"
          whileHover={{ boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
        >
          <h3 className="text-lg font-semibold mb-4">Revenus mensuels</h3>
          <div className="h-64">
            <Line data={revenueData} options={chartOptions} />
          </div>
        </motion.div>
      </motion.div>

      {/* Distribution des membres */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8"
        variants={itemVariants}
      >
        <motion.div 
          className="bg-white rounded-xl shadow-md p-4"
          whileHover={{ boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
        >
          <h3 className="text-lg font-semibold mb-4">Distribution des membres</h3>
          <div className="h-64">
            <Doughnut data={membershipDistribution} options={chartOptions} />
          </div>
        </motion.div>

        <motion.div 
          className="bg-white rounded-xl shadow-md p-4"
          whileHover={{ boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
        >
          <h3 className="text-lg font-semibold mb-4">Prochains événements</h3>
          <div className="space-y-3 overflow-y-auto h-64 pr-2">
            {events.map((event) => (
              <motion.div 
                key={event.id}
                className="flex items-center bg-gray-50 rounded-lg p-3"
                whileHover={{ scale: 1.02, backgroundColor: "#F0F7FF" }}
              >
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-16 h-16 object-cover rounded-lg mr-3"
                />
                <div>
                  <h4 className="font-medium">{event.title}</h4>
                  <p className="text-sm text-gray-600">{event.date} • {event.time}</p>
                  <div className="flex items-center mt-1">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {event.ticketsSold}/{event.ticketsAvailable} billets
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Projets de cagnotte */}
      <motion.div 
        variants={itemVariants}
      >
        <h3 className="text-lg font-semibold mb-4">Projets de cagnotte en cours</h3>
        <div className="space-y-4">
          {fundProjects.map((project) => {
            const progress = Math.round((project.current / project.target) * 100);
            
            return (
              <motion.div 
                key={project.id}
                className="bg-white rounded-xl shadow-md p-4"
                whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
              >
                <div className="flex flex-col md:flex-row">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full md:w-32 h-32 object-cover rounded-lg mb-4 md:mb-0 md:mr-4"
                  />
                  <div className="flex-1">
                    <h4 className="font-semibold">{project.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                      <div 
                        className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] h-2.5 rounded-full" 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">{project.current}€ collectés</span>
                      <span className="text-blue-600">{progress}%</span>
                      <span className="text-gray-700">Objectif: {project.target}€</span>
                    </div>
                    <div className="mt-3 flex justify-between items-center">
                      <span className="text-xs text-gray-500">{project.contributors} contributeurs</span>
                      <motion.button
                        className="px-4 py-1.5 text-sm bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-full"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Contribuer
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
