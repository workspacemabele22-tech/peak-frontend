import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Menu, Transition } from '@headlessui/react';
import { XMarkIcon, ArrowPathIcon, EllipsisVerticalIcon, EyeIcon, PencilIcon, TrashIcon, XCircleIcon, UsersIcon, CalendarIcon } from '@heroicons/react/24/outline';
import { dataService } from '../services/dataService';
import { ErrorHandler } from '../utils/errorHandler';
import LoadingSpinner from '../components/LoadingSpinner';

interface Team {
  id: number;
  name: string;
  description: string;
}

const Teams: React.FC = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [viewingTeam, setViewingTeam] = useState<Team | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    setLoading(true);
    try {
      const response = await dataService.getTeams();
      console.log('Teams response:', response);
      const data = response?.data || response || [];
      setTeams(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Fetch teams error:', err);
      const error = ErrorHandler.handle(err);
      toast.error(error.message);
      setTeams([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingTeam) {
        await dataService.updateTeam(editingTeam.id, formData);
        toast.success('Team updated successfully');
      } else {
        await dataService.createTeam(formData);
        toast.success('Team created successfully');
      }
      await fetchTeams();
      closeModal();
    } catch (err) {
      const error = ErrorHandler.handle(err);
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleView = (team: Team) => {
    setViewingTeam(team);
    setActiveTab('details');
    setViewModal(true);
  };

  const handleEdit = (team: Team) => {
    setEditingTeam(team);
    setFormData({ name: team.name, description: team.description });
    setShowModal(true);
  };

  const handleDeactivate = async (id: number) => {
    if (confirm('Are you sure you want to deactivate this team?')) {
      try {
        // Add deactivate API call here
        toast.success('Team deactivated successfully');
        await fetchTeams();
      } catch (err) {
        const error = ErrorHandler.handle(err);
        toast.error(error.message);
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this team?')) {
      try {
        await dataService.deleteTeam(id);
        toast.success('Team deleted successfully');
        await fetchTeams();
      } catch (err) {
        const error = ErrorHandler.handle(err);
        toast.error(error.message);
      }
    }
  };

  const openModal = () => {
    setEditingTeam(null);
    setFormData({ name: '', description: '' });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTeam(null);
    setFormData({ name: '', description: '' });
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">
      <LoadingSpinner size="lg" text="Loading teams..." />
    </div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Teams</h1>
        <div className="flex space-x-3">
          <button
            onClick={fetchTeams}
            className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 flex items-center"
          >
            <ArrowPathIcon className="h-4 w-4 mr-2" />
            Refresh
          </button>
          <button
            onClick={openModal}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            Add Team
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-medium">
                {editingTeam ? 'Edit Team' : 'Add New Team'}
              </h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                >
                  {submitting ? (editingTeam ? 'Updating...' : 'Creating...') : (editingTeam ? 'Update' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewModal && viewingTeam && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b bg-gray-50">
              <h2 className="text-xl font-semibold text-gray-900">{viewingTeam.name}</h2>
              <button onClick={() => setViewModal(false)} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'details'
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Details
                </button>
                <button
                  onClick={() => setActiveTab('members')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === 'members'
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <UsersIcon className="h-4 w-4 mr-2" />
                  Members
                </button>
                <button
                  onClick={() => setActiveTab('events')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                    activeTab === 'events'
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Events
                </button>
              </nav>
            </div>
            
            {/* Tab Content */}
            <div className="p-6 overflow-y-auto max-h-96">
              {activeTab === 'details' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Team Name</label>
                      <p className="text-lg text-gray-900 bg-gray-50 p-3 rounded-md">{viewingTeam.name}</p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <p className="text-gray-900 bg-gray-50 p-3 rounded-md">{viewingTeam.description}</p>
                  </div>
                </div>
              )}
              
              {activeTab === 'members' && (
                <div className="text-center py-8">
                  <UsersIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No members found in this team</p>
                </div>
              )}
              
              {activeTab === 'events' && (
                <div className="text-center py-8">
                  <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No events found for this team</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-16">
                #
              </th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Description
              </th>
              <th className="px-4 py-2 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider w-20">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {teams && teams.length > 0 ? teams.map((team, index) => (
              <tr key={team.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-2 text-sm text-gray-600 font-medium">
                  {index + 1}
                </td>
                <td className="px-4 py-2 text-sm font-medium text-gray-900">
                  {team.name}
                </td>
                <td className="px-4 py-2 text-sm text-gray-600 max-w-xs truncate">
                  {team.description}
                </td>
                <td className="px-4 py-2 text-center">
                  <Menu as="div" className="relative inline-block text-left">
                    <Menu.Button className="p-1 rounded-full hover:bg-gray-100 transition-colors">
                      <EllipsisVerticalIcon className="h-5 w-5 text-gray-500" />
                    </Menu.Button>
                    <Transition
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="absolute right-0 bottom-full mb-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50 focus:outline-none">
                        <div className="py-1">
                          <Menu.Item>
                            {({ active }) => (
                              <button
                                onClick={() => handleView(team)}
                                className={`flex items-center w-full px-4 py-2 text-sm ${active ? 'bg-gray-50' : ''} text-gray-700`}
                              >
                                <EyeIcon className="h-4 w-4 mr-3" />
                                View
                              </button>
                            )}
                          </Menu.Item>
                          <Menu.Item>
                            {({ active }) => (
                              <button
                                onClick={() => handleEdit(team)}
                                className={`flex items-center w-full px-4 py-2 text-sm ${active ? 'bg-gray-50' : ''} text-gray-700`}
                              >
                                <PencilIcon className="h-4 w-4 mr-3" />
                                Edit
                              </button>
                            )}
                          </Menu.Item>
                          <Menu.Item>
                            {({ active }) => (
                              <button
                                onClick={() => handleDeactivate(team.id)}
                                className={`flex items-center w-full px-4 py-2 text-sm ${active ? 'bg-gray-50' : ''} text-gray-700`}
                              >
                                <XCircleIcon className="h-4 w-4 mr-3" />
                                Deactivate
                              </button>
                            )}
                          </Menu.Item>
                          <Menu.Item>
                            {({ active }) => (
                              <button
                                onClick={() => handleDelete(team.id)}
                                className={`flex items-center w-full px-4 py-2 text-sm ${active ? 'bg-red-50' : ''} text-red-600`}
                              >
                                <TrashIcon className="h-4 w-4 mr-3" />
                                Delete
                              </button>
                            )}
                          </Menu.Item>
                        </div>
                      </Menu.Items>
                    </Transition>
                  </Menu>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                  No teams found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Teams;