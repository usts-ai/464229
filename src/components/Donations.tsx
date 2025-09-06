import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fundProjects } from '../data/mockData';
import { FaUsers, FaCalendarAlt, FaEuroSign } from 'react-icons/fa';

const Donations: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [donationAmount, setDonationAmount] = useState<number>(20);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isCustomAmount, setIsCustomAmount] = useState<boolean>(false);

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

  const handleProjectClick = (projectId: number) => {
    setSelectedProject(projectId);
    setDonationAmount(20);
    setCustomAmount('');
    setIsCustomAmount(false);
  };

  const closeProjectDetails = () => {
    setSelectedProject(null);
  };

  const handleDonationAmountClick = (amount: number) => {
    setDonationAmount(amount);
    setIsCustomAmount(false);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Ne permettre que des nombres
    if (/^\d*$/.test(value)) {
      setCustomAmount(value);
      setDonationAmount(value ? parseInt(value) : 0);
    }
  };

  const handleCustomAmountClick = () => {
    setIsCustomAmount(true);
    setCustomAmount(donationAmount.toString());
  };

  // Trouver le projet sélectionné
  const currentProject = fundProjects.find(project => project.id === selectedProject);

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
        Cagnottes du club
      </motion.h2>
      
      <motion.p 
        className="text-gray-600 mb-8"
        variants={itemVariants}
      >
        Soutenez les projets du club et participez à son développement !
      </motion.p>
      
      <div className="space-y-5">
        {fundProjects.map((project) => {
          const progress = Math.round((project.current / project.target) * 100);
          
          return (
            <motion.div
              key={project.id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
              variants={itemVariants}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
              onClick={() => handleProjectClick(project.id)}
            >
              <div className="flex flex-col">
                <div className="h-40 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold">{project.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{project.description}</p>
                  
                  <div className="flex items-center mt-3 mb-2 justify-between">
                    <div className="flex items-center text-sm text-gray-600">
                      <FaUsers className="mr-1 text-[#007BFF]" />
                      <span>{project.contributors} contributeurs</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <FaCalendarAlt className="mr-1 text-[#007BFF]" />
                      <span>Fin: {new Date(project.deadline).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2.5 my-3">
                    <div 
                      className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] h-2.5 rounded-full" 
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-bold text-lg text-[#007BFF]">{project.current}€</span>
                      <span className="text-gray-600 text-sm"> / {project.target}€</span>
                    </div>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {progress}%
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal détail du projet et donation */}
      {selectedProject !== null && currentProject && (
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
                src={currentProject.image} 
                alt={currentProject.title}
                className="w-full h-full object-cover"
              />
              <button 
                className="absolute top-2 right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md"
                onClick={closeProjectDetails}
              >
                <span className="text-gray-800">&times;</span>
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <h3 className="text-white text-xl font-bold">{currentProject.title}</h3>
              </div>
            </div>

            <div className="p-5">
              <p className="text-gray-700 mb-4">{currentProject.description}</p>
              
              <div className="mb-4">
                <div className="flex justify-between items-center text-sm mb-1">
                  <div className="flex items-center">
                    <FaUsers className="mr-1 text-[#007BFF]" />
                    <span className="text-gray-600">{currentProject.contributors} contributeurs</span>
                  </div>
                  <div className="flex items-center">
                    <FaCalendarAlt className="mr-1 text-[#007BFF]" />
                    <span className="text-gray-600">Fin le {new Date(currentProject.deadline).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </div>
                </div>

                {(() => {
                  const progress = Math.round((currentProject.current / currentProject.target) * 100);
                  
                  return (
                    <>
                      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                        <div 
                          className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] h-2.5 rounded-full" 
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-bold text-lg text-[#007BFF]">{currentProject.current}€</span>
                          <span className="text-gray-600 text-sm"> / {currentProject.target}€</span>
                        </div>
                        <span className="text-sm font-medium text-blue-800">
                          {progress}% financé
                        </span>
                      </div>
                    </>
                  );
                })()}
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold mb-3 flex items-center">
                  <FaEuroSign className="mr-2 text-green-600" />
                  Faire un don
                </h4>
                
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[10, 20, 50].map((amount) => (
                    <motion.button
                      key={amount}
                      className={`py-2 rounded-lg border ${
                        !isCustomAmount && donationAmount === amount
                          ? 'bg-blue-50 border-blue-500 text-blue-700'
                          : 'border-gray-300 text-gray-700'
                      }`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleDonationAmountClick(amount)}
                    >
                      {amount}€
                    </motion.button>
                  ))}
                </div>
                
                <div className="mb-4">
                  <motion.button
                    className={`w-full py-2 rounded-lg border text-left px-3 ${
                      isCustomAmount
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'border-gray-300 text-gray-700'
                    }`}
                    whileHover={{ scale: 1.01 }}
                    onClick={handleCustomAmountClick}
                  >
                    {isCustomAmount ? (
                      <input
                        type="text"
                        value={customAmount}
                        onChange={handleCustomAmountChange}
                        className="bg-transparent w-full focus:outline-none"
                        placeholder="Montant personnalisé"
                        autoFocus
                      />
                    ) : (
                      <span>Montant personnalisé</span>
                    )}
                  </motion.button>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="font-medium">Total du don:</span>
                  <span className="font-bold text-green-600 text-xl">{donationAmount}€</span>
                </div>

                <motion.button
                  className="w-full py-3 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-lg font-bold"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Contribuer maintenant
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default Donations;
