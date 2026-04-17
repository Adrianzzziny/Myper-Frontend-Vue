import { ref, onMounted } from 'vue';
import type { User } from '../types/user.interface';
import { usersService } from '../services/users.service';

export function useUsers() {
  const users = ref<User[]>([]);
  const isLoading = ref(false);

  const loadUsers = async () => {
    isLoading.value = true;
    try {
      users.value = await usersService.fetchUsers();
    } catch (error) {
      console.error("Error al cargar usuarios: " + error);
    } finally {
      isLoading.value = false;
    }
  };

  const addUser = (newUser: Omit<User, 'id'>) => {
    const maxId = users.value.length > 0 
      ? Math.max(...users.value.map(u => u.id)) 
      : 0;
    
    users.value.push({
      ...newUser,
      id: maxId + 1
    });
  };

  const deleteUser = (id: number) => {
    users.value = users.value.filter(u => u.id !== id);
  };

  const updateUser = (updatedUser: User) => {
  const index = users.value.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users.value[index] = { ...updatedUser };
  }
};

  onMounted(loadUsers);

  return {
    users,
    isLoading,
    addUser,
    deleteUser,
    updateUser
  };
}