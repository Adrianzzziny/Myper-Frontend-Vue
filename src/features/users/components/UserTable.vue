<script setup lang="ts">
import type { User } from '../types/user.interface';

defineProps<{
  users: User[];
  isLoading: boolean;
}>();

const emit = defineEmits<{
  (e: 'edit', user: User): void;
  (e: 'delete', id: number): void;
}>();
</script>

<template>
  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left text-gray-500">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50">
        <tr>
          <th class="px-6 py-3">ID</th>
          <th class="px-6 py-3">Nombre</th>
          <th class="px-6 py-3">Username</th>
          <th class="px-6 py-3">Email</th>
          <th class="px-6 py-3">Teléfono</th>
          <th class="px-6 py-3 text-center">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="isLoading" v-for="i in 5" :key="i" class="animate-pulse border-b bg-white">
          <td v-for="j in 5" :key="j" class="px-6 py-4">
            <div class="h-4 bg-gray-200 rounded w-full"></div>
          </td>
        </tr>

        <tr v-else v-for="user in users" :key="user.id" class="bg-white border-b hover:bg-gray-50">
          <td class="px-6 py-4 font-medium text-gray-900">{{ user.id }}</td>
          <td class="px-6 py-4 font-medium text-gray-900">{{ user.name }}</td>
          <td class="px-6 py-4">{{ user.username }}</td>
          <td class="px-6 py-4">{{ user.email }}</td>
          <td class="px-6 py-4">{{ user.phone }}</td>
          <td class="px-6 py-4 text-center space-x-3">
            <button @click="emit('edit', user)" class="font-medium text-blue-600 hover:underline">Editar</button>
            <button @click="emit('delete', user.id)" class="font-medium text-red-600 hover:underline">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>