import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import UserTable from '../components/UserTable';
import ProjectProgress from '../components/ProjectProgress';
import ActivityFeed from '../components/ActivityFeed';
import NotificationPanel from '../components/NotificationPanel';

const Dashboard: React.FC = () => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] dark:from-[#121212] dark:to-[#1e1e1e]">
      <Header onNotificationClick={() => setShowNotifications(!showNotifications)} />
      
      {/* Notification Panel */}
      <NotificationPanel show={showNotifications} onClose={() => setShowNotifications(false)} />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-[#333] dark:text-white mb-2">
            Tableau de Bord
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Bienvenue sur votre portail de gestion de projet
          </p>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Projets Actifs"
            value="12"
            change="+2"
            icon="project"
            color="#007BFF"
          />
          <StatCard 
            title="Clients"
            value="28"
            change="+5"
            icon="client"
            color="#7B1FA2"
          />
          <StatCard 
            title="Projets Terminés"
            value="47"
            change="+1"
            icon="complete"
            color="#40E0D0"
          />
          <StatCard 
            title="Paiements en Attente"
            value="€8,240"
            change="-€1,200"
            icon="payment"
            color="#FF5252"
            isNegative
          />
        </div>

        {/* Project Progress and Activity Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <ProjectProgress />
          </div>
          <div className="lg:col-span-1">
            <ActivityFeed />
          </div>
        </div>

        {/* Recent Users Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[#333] dark:text-white">Utilisateurs Récents</h2>
            <button className="text-[#007BFF] hover:text-[#0056b3] dark:text-[#40E0D0] dark:hover:text-[#2cb5a5] transition-colors">
              Voir Tous
            </button>
          </div>
          <UserTable />
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
