export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Chapter {
  id: number;
  name: string;
  description: string;
}

export interface Wing {
  id: number;
  name: string;
  description: string;
}

export interface Team {
  id: number;
  name: string;
  description: string;
}

export interface Program {
  id: number;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
}

export interface Member {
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

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}