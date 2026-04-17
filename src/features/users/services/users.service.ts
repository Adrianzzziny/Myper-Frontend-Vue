import type { User } from '../types/user.interface';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const usersService = {
  async fetchUsers(): Promise<User[]> {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Error al obtener usuarios');
    
    const rawData = await response.json();
    
    return rawData.map((user: any) => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone
    }));
  }
};