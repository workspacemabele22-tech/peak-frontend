import api from './api';

interface User {
  id: number;
  name: string;
  email: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
  user: User;
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    console.log('Making API call to:', '/login');
    console.log('With credentials:', credentials);
    const response = await api.post('/login', credentials);
    console.log('API response:', response.data);
    const { data } = response.data;
    const { token, user } = data;
    localStorage.setItem('auth_token', token);
    return { token, user };
  },

  async logout(): Promise<void> {
    await api.post('/logout');
    localStorage.removeItem('auth_token');
  },

  async getProfile(): Promise<User> {
    const response = await api.get('/me');
    return response.data.data;
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  }
};