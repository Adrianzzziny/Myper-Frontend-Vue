<script setup lang="ts">
import { useUsers } from '../composables/useUsers';
import UserTable from '../components/UserTable.vue';

const { users, isLoading, deleteUser } = useUsers();

const handleDelete = (id: number) => {
  if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
    deleteUser(id);
  }
};

const handleEdit = (user: any) => {
  console.log('Editar usuario:', user);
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
        class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-sm"
      >
        Agregar Usuario
      </button>
    </header>

    <UserTable 
      :users="users" 
      :is-loading="isLoading" 
      @delete="handleDelete"
      @edit="handleEdit"
    />
  </main>
</template>