<script setup>
import { RouterLink } from 'vue-router';
import { useAuthStore } from '../store/useAuthStore';


const authStore = useAuthStore();
</script>

<template>
  <div v-if="authStore.isLoggedIn && authStore.userInfo" class="user-bar">
    <div class="user-info">
      <img :src="authStore.userInfo.profile" alt="" class="avatar">
      <span class="user-nickname">{{ authStore.userInfo.nickname }}</span>
    </div>

    <div class="user-bar-actions">
      <RouterLink class="btn btn-icon" to="/posts">
        <span class="icon icon-list"></span>
      </RouterLink>
      <!-- TODO: 나중에 게시글 추가 생기면 Path 수정 필요 -->
      <RouterLink class="btn btn-icon" to="/">
        <span class="icon icon-plus"></span>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>

.user-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--width-wide);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
}
.user-nickname {
  font-weight: 700;
}
.user-bar-actions {
  display: flex;
  gap: var(--space-2);
}
.user-info {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
</style>
