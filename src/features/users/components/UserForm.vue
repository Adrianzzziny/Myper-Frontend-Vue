<script setup lang="ts">
import { reactive, onMounted } from 'vue';
import type { User } from '../types/user.interface';

const props = defineProps<{
  user?: User | null;
  title: string;
}>();

const emit = defineEmits<{
  (e: 'save', user: Omit<User, 'id'> | User): void;
  (e: 'close'): void;
}>();

const formData = reactive({
  name: '',
  username: '',
  email: '',
  phone: ''
});

const errors = reactive({
  name: '',
  username: '',
  phone: ''
});

onMounted(() => {
  if (props.user) {
    Object.assign(formData, props.user);
  }
});

const validateName = (val: string) => {
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  errors.name = !regex.test(val) && val.length > 0 
    ? 'Solo se permiten letras y espacios' 
    : '';
};

const validateUsername = (val: string) => {
  const regex = /^[a-zA-Z]+$/;
  errors.username = !regex.test(val) && val.length > 0 
    ? 'El usuario solo debe contener letras' 
    : '';
};

const validatePhone = (val: string) => {
  const regex = /^[0-9()-\sxX]+$/; 
  errors.phone = !regex.test(val) && val.length > 0 
    ? 'Solo números, paréntesis, guiones y extensiones (x) permitidos' 
    : '';
};

const handleSubmit = () => {
  validateName(formData.name);
  validateUsername(formData.username);
  validatePhone(formData.phone);

  const hasErrors = Object.values(errors).some(err => err !== '');
  
  if (!hasErrors) {
    emit('save', { ...formData, id: props.user?.id } as any);
  }
};
</script>

<template>
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
    <div class="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
      <header class="p-6 border-b">
        <h2 class="text-xl font-bold text-gray-900">{{ title }}</h2>
      </header>

      <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Nombre Completo</label>
          <input 
            v-model="formData.name" 
            @input="validateName(formData.name)"
            type="text" 
            required
            class="mt-1 block w-full rounded-md shadow-sm sm:text-sm p-2 border focus:ring-indigo-500 focus:border-indigo-500"
            :class="errors.name ? 'border-red-500' : 'border-gray-300'"
          >
          <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ errors.name }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Username</label>
          <input 
            v-model="formData.username" 
            @input="validateUsername(formData.username)"
            type="text" 
            required
            class="mt-1 block w-full rounded-md shadow-sm sm:text-sm p-2 border focus:ring-indigo-500 focus:border-indigo-500"
            :class="errors.username ? 'border-red-500' : 'border-gray-300'"
          >
          <p v-if="errors.username" class="text-red-500 text-xs mt-1">{{ errors.username }}</p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Email</label>
          <input 
            v-model="formData.email" 
            type="email" 
            required
            class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
          >
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700">Teléfono</label>
          <input 
            v-model="formData.phone" 
            @input="validatePhone(formData.phone)"
            type="text" 
            required
            placeholder="(01) 444-5555"
            class="mt-1 block w-full rounded-md shadow-sm sm:text-sm p-2 border focus:ring-indigo-500 focus:border-indigo-500"
            :class="errors.phone ? 'border-red-500' : 'border-gray-300'"
          >
          <p v-if="errors.phone" class="text-red-500 text-xs mt-1">{{ errors.phone }}</p>
        </div>

        <footer class="flex justify-end space-x-3 pt-4">
          <button type="button" @click="emit('close')"
            class="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
            Cancelar
          </button>
          <button type="submit"
            class="bg-indigo-600 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700">
            Guardar
          </button>
        </footer>
      </form>
    </div>
  </div>
</template>