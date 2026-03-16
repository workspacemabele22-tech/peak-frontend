import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { dataService } from '../services/dataService';
import { ErrorHandler } from '../utils/errorHandler';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    chapters: 0,
    wings: 0,
    teams: 0,
    programs: 0,
    members: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [chapters, wings, teams, programs, members] = await Promise.all([
          dataService.getChapters(),
          dataService.getWings(),
          dataService.getTeams(),
          dataService.getPrograms(),
          dataService.getMembers()
        ]);

        setStats({
          chapters: Array.isArray(chapters) ? chapters.length : 0,
          wings: Array.isArray(wings) ? wings.length : 0,
          teams: Array.isArray(teams) ? teams.length : 0,
          programs: Array.isArray(programs) ? programs.length : 0,
          members: Array.isArray(members) ? members.length : 0
        });
      } catch (err) {
        const error = ErrorHandler.handle(err);
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" text="Loading dashboard..." />
      </div>
    );
  }

  const statCards = [
    { name: 'Chapters', value: stats.chapters, color: 'bg-blue-500' },
    { name: 'Wings', value: stats.wings, color: 'bg-green-500' },
    { name: 'Teams', value: stats.teams, color: 'bg-yellow-500' },
    { name: 'Programs', value: stats.programs, color: 'bg-purple-500' },
    { name: 'Members', value: stats.members, color: 'bg-red-500' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="text-sm text-gray-500">
          Welcome back! Here's what's happening with your organization.
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {statCards.map((stat) => (
          <div key={stat.name} className="bg-white overflow-hidden shadow-lg rounded-xl border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-lg">{stat.value}</span>
                  </div>
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <a href="/chapters" className="block w-full text-left px-4 py-2 bg-indigo-50 text-indigo-700 rounded-md hover:bg-indigo-100">
              Manage Chapters
            </a>
            <a href="/wings" className="block w-full text-left px-4 py-2 bg-green-50 text-green-700 rounded-md hover:bg-green-100">
              Manage Wings
            </a>
            <a href="/teams" className="block w-full text-left px-4 py-2 bg-yellow-50 text-yellow-700 rounded-md hover:bg-yellow-100">
              Manage Teams
            </a>
            <a href="/programs" className="block w-full text-left px-4 py-2 bg-purple-50 text-purple-700 rounded-md hover:bg-purple-100">
              Manage Programs
            </a>
            <a href="/members" className="block w-full text-left px-4 py-2 bg-red-50 text-red-700 rounded-md hover:bg-red-100">
              Manage Members
            </a>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
          <div className="text-sm text-gray-500">
            <p>No recent activity to display.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;