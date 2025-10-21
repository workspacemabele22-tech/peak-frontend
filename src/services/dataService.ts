import api from './api';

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

interface Program {
  id: number;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
}

interface Member {
  id: number;
  name: string;
  email: string;
  phone_number?: string;
  date_of_birth?: string;
  gender?: string;
  address?: string;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  chapter_id?: number;
  team_id?: number;
  wing_id?: number;
}

export const dataService = {
  // Chapters
  async getChapters(): Promise<Chapter[]> {
    const response = await api.get('/chapters');
    return response.data;
  },

  async createChapter(chapter: Omit<Chapter, 'id'>): Promise<Chapter> {
    const response = await api.post('/chapters', chapter);
    return response.data;
  },

  async updateChapter(id: number, chapter: Omit<Chapter, 'id'>): Promise<Chapter> {
    const response = await api.put(`/chapters/${id}`, chapter);
    return response.data;
  },

  async deleteChapter(id: number): Promise<void> {
    await api.delete(`/chapters/${id}`);
  },

  // Wings
  async getWings(): Promise<Wing[]> {
    const response = await api.get('/wings');
    return response.data;
  },

  async createWing(wing: Omit<Wing, 'id'>): Promise<Wing> {
    const response = await api.post('/wings', wing);
    return response.data;
  },

  async updateWing(id: number, wing: Omit<Wing, 'id'>): Promise<Wing> {
    const response = await api.put(`/wings/${id}`, wing);
    return response.data;
  },

  async deleteWing(id: number): Promise<void> {
    await api.delete(`/wings/${id}`);
  },

  // Teams
  async getTeams(): Promise<Team[]> {
    const response = await api.get('/teams');
    return response.data;
  },

  async createTeam(team: Omit<Team, 'id'>): Promise<Team> {
    const response = await api.post('/teams', team);
    return response.data;
  },

  async updateTeam(id: number, team: Omit<Team, 'id'>): Promise<Team> {
    const response = await api.put(`/teams/${id}`, team);
    return response.data;
  },

  async deleteTeam(id: number): Promise<void> {
    await api.delete(`/teams/${id}`);
  },

  // Programs
  async getPrograms(): Promise<Program[]> {
    const response = await api.get('/programs');
    return response.data;
  },

  async createProgram(program: Omit<Program, 'id'>): Promise<Program> {
    const response = await api.post('/programs', program);
    return response.data;
  },

  async updateProgram(id: number, program: Omit<Program, 'id'>): Promise<Program> {
    const response = await api.put(`/programs/${id}`, program);
    return response.data;
  },

  async deleteProgram(id: number): Promise<void> {
    await api.delete(`/programs/${id}`);
  },

  // Members
  async getMembers(): Promise<Member[]> {
    const response = await api.get('/members');
    return response.data;
  },

  async inviteMember(member: { name: string; email: string }): Promise<Member> {
    const response = await api.post('/members', member);
    return response.data;
  },

  async assignMember(id: number, assignment: { chapter_id?: number; team_id?: number; wing_id?: number }): Promise<Member> {
    const response = await api.put(`/members/${id}/assign`, assignment);
    return response.data;
  }
};