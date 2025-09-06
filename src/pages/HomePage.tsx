import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TabNavigation from '../components/TabNavigation';
import Dashboard from '../components/Dashboard';
import Events from '../components/Events';
import Tickets from '../components/Tickets';
import Donations from '../components/Donations';
import Profile from '../components/Profile';
import { motion, AnimatePresence } from 'framer-motion';

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Dashboard />;
      case 'events':
        return <Events />;
      case 'tickets':
        return <Tickets />;
      case 'donations':
        return <Donations />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  const pageVariants = {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ type: "tween", duration: 0.3 }}
          className="min-h-screen"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
      
      {/* Le Footer ne s'affiche que sur la page d'accueil */}
      {activeTab === 'home' && <Footer />}
      
      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default HomePage;
