import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiUpload, FiMessageSquare, FiCheckSquare, FiAlertCircle, 
  FiUser, FiRefreshCw, FiCreditCard, FiLayers 
} from 'react-icons/fi';

interface Activity {
  id: number;
  user: string;
  action: string;
  target: string;
  time: string;
  type: 'update' | 'comment' | 'complete' | 'alert' | 'deploy' | 'payment';
  userImg?: string;
}

const mockActivities: Activity[] = [
  {
    id: 1,
    user: 'Thomas Durant',
    action: 'a déployé',
    target: 'Application mobile v2.3',
    time: 'Il y a 5 minutes',
    type: 'deploy',
    userImg: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 2,
    user: 'Marie Dubois',
    action: 'a commenté sur',
    target: 'Page d\'accueil',
    time: 'Il y a 30 minutes',
    type: 'comment',
    userImg: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 3,
    user: 'Alexandre Petit',
    action: 'a terminé',
    target: 'Module d\'authentification',
    time: 'Il y a 1 heure',
    type: 'complete',
    userImg: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 4,
    user: 'Système',
    action: 'a détecté un problème avec',
    target: 'Serveur de base de données',
    time: 'Il y a 2 heures',
    type: 'alert',
  },
  {
    id: 5,
    user: 'Julie Laurent',
    action: 'a mis à jour',
    target: 'Documentation API',
    time: 'Il y a 3 heures',
    type: 'update',
    userImg: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 6,
    user: 'Sophie Moreau',
    action: 'a effectué un paiement pour',
    target: 'Projet e-commerce',
    time: 'Il y a 5 heures',
    type: 'payment',
    userImg: 'https://images.pexels.com/photos/3992656/pexels-photo-3992656.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

const ActivityFeed: React.FC = () => {
  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'update':
        return <FiRefreshCw className="h-4 w-4 text-blue-500" />;
      case 'comment':
        return <FiMessageSquare className="h-4 w-4 text-indigo-500" />;
      case 'complete':
        return <FiCheckSquare className="h-4 w-4 text-green-500" />;
      case 'alert':
        return <FiAlertCircle className="h-4 w-4 text-red-500" />;
      case 'deploy':
        return <FiUpload className="h-4 w-4 text-purple-500" />;
      case 'payment':
        return <FiCreditCard className="h-4 w-4 text-yellow-500" />;
      default:
        return <FiLayers className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg h-full p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Activités Récentes</h2>
        <button className="text-[#007BFF] hover:text-[#0056b3] dark:text-[#40E0D0] dark:hover:text-[#2cb5a5] transition-colors text-sm">
          Tout voir
        </button>
      </div>

      <div className="space-y-6">
        {mockActivities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex"
          >
            {/* Timeline line */}
            <div className="relative flex flex-col items-center mr-4">
              <div className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center z-10">
                {activity.userImg ? (
                  <img
                    src={activity.userImg}
                    alt={`${activity.user} avatar`}
                    className="h-full w-full rounded-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E";
                      (e.target as HTMLImageElement).style.backgroundColor = "#3b82f6";
                    }}
                  />
                ) : (
                  <div className="h-full w-full rounded-full bg-blue-500 flex items-center justify-center text-white">
                    <FiUser className="h-5 w-5" />
                  </div>
                )}
              </div>
              {index < mockActivities.length - 1 && (
                <div className="w-0.5 bg-gray-200 dark:bg-gray-700 absolute top-10 bottom-0" />
              )}
            </div>

            {/* Activity content */}
            <div className="flex-1 pb-6">
              <div className="flex items-center mb-1">
                <span className="font-medium text-gray-900 dark:text-white">{activity.user}</span>
                <span className="text-gray-500 dark:text-gray-400 mx-1">{activity.action}</span>
                <span className="font-medium text-gray-900 dark:text-white">{activity.target}</span>
              </div>
              
              <div className="flex items-center text-sm">
                <div className="flex items-center mr-2">
                  {getActivityIcon(activity.type)}
                </div>
                <span className="text-gray-500 dark:text-gray-400">{activity.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Show more button */}
      <div className="mt-2 pt-4 border-t border-gray-100 dark:border-gray-700 text-center">
        <button className="text-sm text-[#007BFF] dark:text-[#40E0D0] hover:underline">
          Charger plus d'activités
        </button>
      </div>
    </motion.div>
  );
};

export default ActivityFeed;
