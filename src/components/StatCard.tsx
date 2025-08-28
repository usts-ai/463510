import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown, FiGrid, FiUsers, FiCheckCircle, FiCreditCard } from 'react-icons/fi';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
  color: string;
  isNegative?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, color, isNegative = false }) => {
  // Icon selection based on prop
  const getIcon = () => {
    switch (icon) {
      case 'project':
        return <FiGrid />;
      case 'client':
        return <FiUsers />;
      case 'complete':
        return <FiCheckCircle />;
      case 'payment':
        return <FiCreditCard />;
      default:
        return <FiGrid />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ translateY: -5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 relative overflow-hidden"
    >
      {/* Background decorative element */}
      <div 
        className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full opacity-10"
        style={{ backgroundColor: color }}
      ></div>

      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</h3>
          <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{value}</p>
        </div>
        <div 
          className="h-12 w-12 rounded-full flex items-center justify-center text-white"
          style={{ backgroundColor: color }}
        >
          <span className="text-xl">
            {getIcon()}
          </span>
        </div>
      </div>

      <div className="flex items-center mt-1">
        <span className={`mr-1 text-lg ${isNegative ? 'text-red-500' : 'text-green-500'}`}>
          {isNegative ? <FiTrendingDown /> : <FiTrendingUp />}
        </span>
        <span className={`font-medium ${isNegative ? 'text-red-500' : 'text-green-500'}`}>
          {change}
        </span>
        <span className="text-gray-500 dark:text-gray-400 text-sm ml-2">
          depuis le mois dernier
        </span>
      </div>
    </motion.div>
  );
};

export default StatCard;
