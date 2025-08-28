import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiBell, FiMessageSquare, FiRefreshCw, FiCreditCard, FiAlertCircle } from 'react-icons/fi';

interface NotificationPanelProps {
  show: boolean;
  onClose: () => void;
}

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'message' | 'update' | 'payment' | 'alert';
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    title: 'Nouveau message',
    message: 'Marie Dubois a laissé un commentaire sur votre rapport.',
    time: 'Il y a 5 minutes',
    read: false,
    type: 'message'
  },
  {
    id: 2,
    title: 'Mise à jour disponible',
    message: 'La nouvelle version de l\'application est prête à être déployée.',
    time: 'Il y a 30 minutes',
    read: false,
    type: 'update'
  },
  {
    id: 3,
    title: 'Paiement reçu',
    message: 'Le paiement de 2500€ de TechCorp SA a été confirmé.',
    time: 'Il y a 1 heure',
    read: true,
    type: 'payment'
  },
  {
    id: 4,
    title: 'Problème détecté',
    message: 'Erreur d\'accès à la base de données sur le projet e-commerce.',
    time: 'Il y a 3 heures',
    read: true,
    type: 'alert'
  },
  {
    id: 5,
    title: 'Nouveau message',
    message: 'Sophie Moreau a envoyé un document pour validation.',
    time: 'Il y a 5 heures',
    read: true,
    type: 'message'
  }
];

const NotificationPanel: React.FC<NotificationPanelProps> = ({ show, onClose }) => {
  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'message':
        return (
          <div className="h-9 w-9 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-500 dark:text-blue-300">
            <FiMessageSquare className="h-5 w-5" />
          </div>
        );
      case 'update':
        return (
          <div className="h-9 w-9 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center text-green-500 dark:text-green-300">
            <FiRefreshCw className="h-5 w-5" />
          </div>
        );
      case 'payment':
        return (
          <div className="h-9 w-9 rounded-full bg-yellow-100 dark:bg-yellow-900 flex items-center justify-center text-yellow-500 dark:text-yellow-300">
            <FiCreditCard className="h-5 w-5" />
          </div>
        );
      case 'alert':
        return (
          <div className="h-9 w-9 rounded-full bg-red-100 dark:bg-red-900 flex items-center justify-center text-red-500 dark:text-red-300">
            <FiAlertCircle className="h-5 w-5" />
          </div>
        );
      default:
        return (
          <div className="h-9 w-9 rounded-full bg-gray-100 dark:bg-gray-900 flex items-center justify-center text-gray-500 dark:text-gray-300">
            <FiBell className="h-5 w-5" />
          </div>
        );
    }
  };

  const unreadCount = mockNotifications.filter(notification => !notification.read).length;

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 dark:bg-black/50 z-40 md:hidden"
            onClick={onClose}
          />

          {/* Notification panel */}
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white dark:bg-gray-900 shadow-xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="px-4 py-5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Notifications</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Vous avez <span className="font-semibold text-blue-500 dark:text-blue-400">{unreadCount}</span> notifications non lues
                </p>
              </div>
              <button 
                onClick={onClose}
                className="h-8 w-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* Notification list */}
            <div className="flex-1 overflow-y-auto">
              {mockNotifications.map((notification) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 border-b border-gray-200 dark:border-gray-800 ${
                    !notification.read ? 'bg-blue-50 dark:bg-gray-800/50' : ''
                  }`}
                >
                  <div className="flex">
                    <div className="mr-4">{getNotificationIcon(notification.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-gray-800 dark:text-white">
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <span className="h-2 w-2 bg-blue-500 rounded-full"></span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
              <div className="flex justify-between mb-4">
                <button className="text-sm font-medium text-blue-500 dark:text-blue-400 hover:underline">
                  Marquer tout comme lu
                </button>
                <button className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:underline">
                  Supprimer tout
                </button>
              </div>
              <button className="w-full py-2 px-4 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-medium rounded-lg transition-colors">
                Voir toutes les notifications
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotificationPanel;
