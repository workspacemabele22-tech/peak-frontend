import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { dataService } from '../services/dataService';
import { ErrorHandler } from '../utils/errorHandler';
import LoadingSpinner from '../components/LoadingSpinner';

interface Member {
  id: number;
  name: string;
  email: string;
  phone_number?: string;
}

interface Chapter {
  id: number;
  name: string;
  description: string;
}

interface Wing {
  id: number;
  name: string;
  description: string;
}

interface Team {
  id: number;
  name: string;
  description: string;
}

const Members: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [wings, setWings] = useState<Wing[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [inviteData, setInviteData] = useState({ name: '', email: '' });
  const [assignData, setAssignData] = useState({ chapter_id: '', team_id: '', wing_id: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [membersData, chaptersData, wingsData, teamsData] = await Promise.all([
        dataService.getMembers(),
        dataService.getChapters(),
        dataService.getWings(),
        dataService.getTeams()
      ]);
      setMembers(Array.isArray(membersData) ? membersData : []);
      setChapters(Array.isArray(chaptersData) ? chaptersData : []);
      setWings(Array.isArray(wingsData) ? wingsData : []);
      setTeams(Array.isArray(teamsData) ? teamsData : []);
    } catch (err) {
      ErrorHandler.showError(ErrorHandler.handle(err));
    } finally {
      setLoading(false);
    }
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dataService.inviteMember(inviteData);
      await fetchData();
      setShowInviteForm(false);
      setInviteData({ name: '', email: '' });
    } catch (err) {
      ErrorHandler.showError(ErrorHandler.handle(err));
    }
  };

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember) return;
    
    try {
      const assignment = {
        chapter_id: assignData.chapter_id ? parseInt(assignData.chapter_id) : undefined,
        team_id: assignData.team_id ? parseInt(assignData.team_id) : undefined,
        wing_id: assignData.wing_id ? parseInt(assignData.wing_id) : undefined
      };
      
      await dataService.assignMember(selectedMember.id, assignment);
      await fetchData();
      setShowAssignForm(false);
      setSelectedMember(null);
      setAssignData({ chapter_id: '', team_id: '', wing_id: '' });
    } catch (err) {
      ErrorHandler.showError(ErrorHandler.handle(err));
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">
      <LoadingSpinner size="lg" text="Loading members..." />
    </div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Members</h1>
        <button
          onClick={() => setShowInviteForm(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
        >
          Invite Member
        </button>
      </div>

      {showInviteForm && (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">Invite New Member</h2>
          <form onSubmit={handleInvite} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                required
                value={inviteData.name}
                onChange={(e) => setInviteData({ ...inviteData, name: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                required
                value={inviteData.email}
                onChange={(e) => setInviteData({ ...inviteData, email: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Send Invitation
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowInviteForm(false);
                  setInviteData({ name: '', email: '' });
                }}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {showAssignForm && selectedMember && (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">Assign Member: {selectedMember.name}</h2>
          <form onSubmit={handleAssign} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Chapter</label>
              <select
                value={assignData.chapter_id}
                onChange={(e) => setAssignData({ ...assignData, chapter_id: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="">Select Chapter</option>
                {chapters.map((chapter) => (
                  <option key={chapter.id} value={chapter.id}>{chapter.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Wing</label>
              <select
                value={assignData.wing_id}
                onChange={(e) => setAssignData({ ...assignData, wing_id: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="">Select Wing</option>
                {wings.map((wing) => (
                  <option key={wing.id} value={wing.id}>{wing.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Team</label>
              <select
                value={assignData.team_id}
                onChange={(e) => setAssignData({ ...assignData, team_id: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="">Select Team</option>
                {teams.map((team) => (
                  <option key={team.id} value={team.id}>{team.name}</option>
                ))}
              </select>
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
              >
                Assign
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAssignForm(false);
                  setSelectedMember(null);
                  setAssignData({ chapter_id: '', team_id: '', wing_id: '' });
                }}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {members && members.length > 0 ? members.map((member) => (
            <li key={member.id} className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-500">{member.email}</p>
                  {member.phone_number && (
                    <p className="text-sm text-gray-500">{member.phone_number}</p>
                  )}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setSelectedMember(member);
                      setShowAssignForm(true);
                    }}
                    className="text-indigo-600 hover:text-indigo-900"
                  >
                    Assign
                  </button>
                </div>
              </div>
            </li>
          )) : (
            <li className="px-6 py-4 text-center text-gray-500">
              No members found
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Members;