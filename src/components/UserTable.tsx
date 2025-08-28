import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMoreHorizontal, FiCheck, FiX, FiUser } from 'react-icons/fi';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'pending' | 'inactive';
  lastActive: string;
  imgUrl: string | null;
}

const mockUsers: User[] = [
  {
    id: 1,
    name: 'Marie Dubois',
    email: 'marie.dubois@example.com',
    role: 'Administrateur',
    status: 'active',
    lastActive: 'Il y a 5 minutes',
    imgUrl: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 2,
    name: 'Thomas Martin',
    email: 'thomas.martin@example.com',
    role: 'Développeur',
    status: 'active',
    lastActive: 'Il y a 1 heure',
    imgUrl: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 3,
    name: 'Sophie Moreau',
    email: 'sophie.moreau@example.com',
    role: 'Client',
    status: 'pending',
    lastActive: 'Il y a 2 heures',
    imgUrl: 'https://images.pexels.com/photos/3992656/pexels-photo-3992656.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 4,
    name: 'Alexandre Petit',
    email: 'alexandre.petit@example.com',
    role: 'Designer',
    status: 'inactive',
    lastActive: 'Hier',
    imgUrl: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  {
    id: 5,
    name: 'Julie Laurent',
    email: 'julie.laurent@example.com',
    role: 'Chef de projet',
    status: 'active',
    lastActive: 'Il y a 30 minutes',
    imgUrl: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
  }
];

const UserTable: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  
  const getStatusBadge = (status: User['status']) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            <FiCheck className="w-3 h-3 mr-1" />
            Actif
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
            <span className="w-1 h-1 mr-1 bg-yellow-500 rounded-full"></span>
            En attente
          </span>
        );
      case 'inactive':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200">
            <FiX className="w-3 h-3 mr-1" />
            Inactif
          </span>
        );
    }
  };

  const toggleUserMenu = (userId: number) => {
    setSelectedUser(selectedUser === userId ? null : userId);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase border-b border-gray-200 dark:border-gray-700">
          <tr>
            <th className="px-4 py-3 text-left">Utilisateur</th>
            <th className="px-4 py-3 text-left">Rôle</th>
            <th className="px-4 py-3 text-left">Statut</th>
            <th className="px-4 py-3 text-left">Dernière activité</th>
            <th className="px-4 py-3 text-left"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {mockUsers.map((user, index) => (
            <motion.tr
              key={user.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
            >
              <td className="px-4 py-4">
                <div className="flex items-center">
                  {user.imgUrl ? (
                    <img
                      src={user.imgUrl}
                      alt={`${user.name} avatar`}
                      className="h-8 w-8 rounded-full object-cover mr-3"
                      onError={(e) => {
                        // Fallback if image fails to load
                        (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'%3E%3C/path%3E%3Ccircle cx='12' cy='7' r='4'%3E%3C/circle%3E%3C/svg%3E";
                        (e.target as HTMLImageElement).style.backgroundColor = "#3b82f6";
                      }}
                    />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white mr-3">
                      <FiUser className="h-4 w-4" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-gray-800 dark:text-white">{user.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300">{user.role}</td>
              <td className="px-4 py-4">{getStatusBadge(user.status)}</td>
              <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300">{user.lastActive}</td>
              <td className="px-4 py-4 text-right relative">
                <button
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                  onClick={() => toggleUserMenu(user.id)}
                >
                  <FiMoreHorizontal className="h-5 w-5" />
                </button>
                {selectedUser === user.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                  >
                    <div className="py-1">
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                        Voir le profil
                      </a>
                      <a href="#" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                        Éditer l'utilisateur
                      </a>
                      <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700">
                        Désactiver le compte
                      </a>
                    </div>
                  </motion.div>
                )}
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
