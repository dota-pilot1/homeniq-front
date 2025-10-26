import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User } from '@/features/auth/types';

export const useUserStore = defineStore('user', () => {
  // localStorage에서 사용자 정보 복원
  const savedUser = localStorage.getItem('user');
  const user = ref<User | null>(savedUser && savedUser !== 'undefined' ? JSON.parse(savedUser) : null);
  const token = ref<string | null>(localStorage.getItem('token') || null);

  const isLoggedIn = computed(() => !!user.value && !!token.value);

  function setUser(userData: User) {
    console.log('🔵 Pinia setUser 호출:', userData);
    user.value = userData;
    localStorage.setItem('user', JSON.stringify(userData));
  }

  function setToken(tokenValue: string) {
    console.log('🔵 Pinia setToken 호출:', tokenValue);
    token.value = tokenValue;
    localStorage.setItem('token', tokenValue);
  }

  function logout() {
    console.log('🔵 Pinia logout 호출');
    user.value = null;
    token.value = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }

  return {
    user,
    token,
    isLoggedIn,
    setUser,
    setToken,
    logout,
  };
});
