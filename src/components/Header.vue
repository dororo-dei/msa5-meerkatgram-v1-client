<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { useAuthStore } from '../store/useAuthStore';
import myAxios from '../api/myAxios';

// 현재 Vue 앱에 등록된 라우터 인스턴스를 가져옴
const router = useRouter();
const authStore = useAuthStore();

// 로그인 화면으로 이동하는 함수를 정의
const redirectLogin = () => {
  // 기존 URL을 히스토리 스택에 추가하고 해당 URL로 이동
  // router.push(): 전달한 경로와 일치하는 라우트를 찾아 해당 화면으로 이동
  // 이동 기록이 남아 브라우저의 뒤로 가기로 이전 페이지에 돌아갈 수 있음
  router.push('/login');
}

const redirectSignUp = () => {
  router.push('/sign-up');
}

const logout = async () => {
  try {
    await myAxios.post('/api/auth/logout');
    authStore.clearAuthStore();
  } catch(error) {
    console.log(error);
    alert('로그아웃 처리에 실패했습니다');
  }
  
  authStore.clearAuthStore();
}
</script>

<template>
    <header class="header">
      <RouterLink class="logo" to="/">Meerkatgram</RouterLink>
      <div class="header-actions">
        <button 
        v-if="!authStore.isLoggedIn"
        class="btn btn-small btn-outline"
        @click="redirectLogin()"
        >로그인</button>

        <button 
        v-if="!authStore.isLoggedIn"
        class="btn btn-small"
        @click="redirectSignUp()"
        >회원가입</button>

        <button 
        v-if="authStore.isLoggedIn"
        class="btn btn-small"
        @click="logout()"
        >로그아웃</button>
      </div>
    </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--width-wide);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
}
.logo {
  font-size: 22px;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: -0.02em;
}
.header-actions {
  display: flex;
  gap: var(--space-2);
}
</style>
