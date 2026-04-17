<script setup lang="ts">
import { useUsers } from '../composables/useUsers';
import UserTable from '../components/UserTable.vue';
import UserForm from '../components/UserForm.vue';
import type { User } from '../types/user.interface';
import { ref } from 'vue';

const { users, isLoading, deleteUser, addUser, updateUser } = useUsers();

const isModalOpen = ref(false);
const selectedUser = ref<User | null>(null);

const handleDelete = (id: number) => {
  if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
    deleteUser(id);
  }
};

const openCreateModal = () => {
  selectedUser.value = null;
  isModalOpen.value = true;
};

const openEditModal = (user: User) => {
  selectedUser.value = { ...user };
  isModalOpen.value = true;
};

const handleSave = (data: any) => {
  if (selectedUser.value) {
    updateUser(data); 
  } else {
    addUser(data);
  }
  isModalOpen.value = false;
};
</script>

<template>
  <main class="p-8 max-w-7xl mx-auto">
    <header class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Gestión de Usuarios</h1>
        <p class="text-gray-600">Administra los usuarios del sistema de forma local.</p>
      </div>
      <button
        @click="openCreateModal"
        class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-sm"
      >
        Agregar Usuario
      </button>
    </header>

    <UserTable 
      :users="users" 
      :is-loading="isLoading" 
      @delete="handleDelete"
      @edit="openEditModal"
    />

    <UserForm 
    v-if="isModalOpen"
    :user="selectedUser"
    :title="selectedUser ? 'Editar Usuario' : 'Nuevo Usuario'"
    @close="isModalOpen = false"
    @save="handleSave"
  />

  </main>
</template>