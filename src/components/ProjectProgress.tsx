import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FiArrowRight, FiCalendar, FiClock, FiTag } from 'react-icons/fi';

interface Project {
  id: number;
  name: string;
  client: string;
  deadline: string;
  progress: number;
  status: 'en cours' | 'en attente' | 'terminé' | 'paiement dû';
  tags: string[];
}

const mockProjects: Project[] = [
  {
    id: 1,
    name: 'Application de gestion client',
    client: 'TechCorp SA',
    deadline: '15 Sep 2025',
    progress: 85,
    status: 'en cours',
    tags: ['React', 'Node.js', 'MongoDB']
  },
  {
    id: 2,
    name: 'Refonte du site e-commerce',
    client: 'Boutique Élégance',
    deadline: '30 Sep 2025',
    progress: 45,
    status: 'en cours',
    tags: ['Vue.js', 'Express', 'PostgreSQL']
  },
  {
    id: 3,
    name: 'Application mobile de réservation',
    client: 'RestaurantPlus',
    deadline: '10 Oct 2025',
    progress: 25,
    status: 'en cours',
    tags: ['React Native', 'Firebase']
  },
  {
    id: 4,
    name: 'Système de gestion des stocks',
    client: 'LogistiPro',
    deadline: '5 Nov 2025',
    progress: 10,
    status: 'en attente',
    tags: ['Angular', 'Python', 'MySQL']
  },
  {
    id: 5,
    name: 'Portail intranet collaboratif',
    client: 'ConseilCo',
    deadline: '25 Aug 2025',
    progress: 95,
    status: 'paiement dû',
    tags: ['React', 'GraphQL', 'MongoDB']
  }
];

const ProjectProgress: React.FC = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  // Prepare data for chart
  const chartData = mockProjects.map(project => ({
    name: project.name.substring(0, 15) + (project.name.length > 15 ? '...' : ''),
    progression: project.progress,
  }));

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'en cours':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'en attente':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'terminé':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'paiement dû':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
    >
      <div className="flex flex-wrap items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Progression des Projets</h2>
        <div className="flex mt-2 sm:mt-0">
          <button
            onClick={() => setActiveTab('current')}
            className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
              activeTab === 'current'
                ? 'bg-[#007BFF] text-white dark:bg-[#40E0D0] dark:text-gray-900'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            En cours
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
              activeTab === 'completed'
                ? 'bg-[#007BFF] text-white dark:bg-[#40E0D0] dark:text-gray-900'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            Terminés
          </button>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 5, left: 0, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis 
              dataKey="name" 
              stroke="#9CA3AF"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#E5E7EB' }}
              tick={{ fill: '#6B7280' }}
              angle={-45}
              textAnchor="end"
              height={70}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              tickLine={false}
              axisLine={{ stroke: '#E5E7EB' }}
              tick={{ fill: '#6B7280' }}
              unit="%"
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: 'none', 
                borderRadius: '8px', 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                padding: '8px'
              }}
              formatter={(value) => [`${value}%`, 'Progression']}
              labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
            />
            <Bar 
              dataKey="progression" 
              fill="#007BFF" 
              radius={[4, 4, 0, 0]} 
              animationDuration={1500}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Projects List */}
      <h3 className="text-md font-medium text-gray-700 dark:text-gray-300 mb-3">Détails des projets</h3>
      <div className="space-y-4">
        {mockProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 border rounded-lg cursor-pointer transition-colors ${
              selectedProject === project.id
                ? 'border-[#007BFF] dark:border-[#40E0D0] bg-blue-50 dark:bg-gray-750'
                : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750'
            }`}
            onClick={() => setSelectedProject(project.id === selectedProject ? null : project.id)}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">{project.name}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">{project.client}</p>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
              </span>
            </div>

            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                <span>Progression</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 dark:from-[#40E0D0] dark:to-[#2cb5a5]" 
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Details (only show when project is selected) */}
            {selectedProject === project.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
                className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <FiCalendar className="text-gray-400 mr-2" />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Date limite</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{project.deadline}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <FiClock className="text-gray-400 mr-2" />
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Temps estimé</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">120 heures</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center">
                  <FiTag className="text-gray-400 mr-2" />
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button className="flex items-center text-sm text-[#007BFF] dark:text-[#40E0D0] hover:underline">
                    Voir les détails <FiArrowRight className="ml-1" />
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectProgress;
