<template>
  <div class="home-page">
    <!-- 로그인한 경우 환영 메시지 -->
    <div v-if="userStore.isLoggedIn" class="welcome-section">
      <h1 class="welcome-title">👋 환영합니다, {{ userStore.user?.name }}님!</h1>
      <p class="welcome-message">Super-HomeniQ에 오신 것을 환영합니다.</p>
      
      <div class="user-info-card">
        <h2>내 정보</h2>
        <div class="info-item">
          <span class="label">이름:</span>
          <span class="value">{{ userStore.user?.name }}</span>
        </div>
        <div class="info-item">
          <span class="label">이메일:</span>
          <span class="value">{{ userStore.user?.email }}</span>
        </div>
        <div class="info-item">
          <span class="label">회원 ID:</span>
          <span class="value">#{{ userStore.user?.id }}</span>
        </div>
      </div>
    </div>

    <!-- 로그인하지 않은 경우 -->
    <div v-else class="coming-soon">
      <p>🚀 로그인 후 이용해주세요</p>
      <router-link to="/login" class="login-button">로그인하기</router-link>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useUserStore } from '@/shared/stores/useUserStore';

const userStore = useUserStore();

// 컴포넌트 마운트 시 상태 확인
onMounted(() => {
  console.log('🏠 Home 페이지 마운트됨');
  console.log('🏠 isLoggedIn:', userStore.isLoggedIn);
  console.log('🏠 user:', userStore.user);
  console.log('🏠 token:', userStore.token);
});
</script>

<style scoped>
.home-page {
  padding: 2rem 0;
}

.welcome-section {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.welcome-title {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 1rem;
  text-align: center;
}

.welcome-message {
  font-size: 1.2rem;
  color: #7f8c8d;
  text-align: center;
  margin-bottom: 3rem;
}

.user-info-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 2rem;
  border: 1px solid #e5e5e5;
}

.user-info-card h2 {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid #42b883;
  padding-bottom: 0.5rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 1rem 0;
  border-bottom: 1px solid #ecf0f1;
}

.info-item:last-child {
  border-bottom: none;
}

.info-item .label {
  font-weight: 600;
  color: #2c3e50;
}

.info-item .value {
  color: #42b883;
  font-weight: 500;
}

.coming-soon {
  text-align: center;
  padding: 6rem 2rem;
}

.coming-soon p {
  color: #718096;
  font-size: 1.5rem;
  font-weight: 500;
  margin-bottom: 2rem;
}

.login-button {
  display: inline-block;
  padding: 1rem 2rem;
  background-color: #42b883;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.3);
}

.login-button:hover {
  background-color: #35a372;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.4);
}

:global(.dark) .welcome-title {
  color: #e5e5e5;
}

:global(.dark) .welcome-message {
  color: #a0aec0;
}

:global(.dark) .user-info-card {
  background: #1a1a1a;
  border-color: #333;
}

:global(.dark) .user-info-card h2 {
  color: #e5e5e5;
}

:global(.dark) .info-item {
  border-color: #333;
}

:global(.dark) .info-item .label {
  color: #a0aec0;
}

:global(.dark) .coming-soon p {
  color: #a0aec0;
}
</style>
