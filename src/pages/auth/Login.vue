<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import loginValidator from '../../utils/vaidator/domain/auth/loginValidator';

const loginForm = ref({
  email: '',
  password: ''
});

const validErrors = ref({
  email: '',
  password: '',
});

const handleSubmit = () => {
  // 유효성 검사
  validErrors.value.email = loginValidator.email(loginForm.value.email);
  validErrors.value.password = loginValidator.password(loginForm.value.password);

  if(validErrors.value.email || validErrors.value.password) {
    // 유효성 검사 실패시, `handlerSubmit()` 처리 종료
    return;
  }

  // 로그인 API 흐름
}
</script>

<template>
  <main class="page page-narrow stack">
    <h2 class="hero-logo">Meerkatgram</h2>
    <form class="form"  novalidate @submit.prevent="handleSubmit"> <!-- .prevent: 기존 이벤트 삭제하고 내가 작성한 event 실행 -->
      <div class="field">
        <label for="email" class="field-label">이메일</label>
        <input type="email" class="input" id="email" placeholder="user@example.com" v-model="loginForm.email">
        <p class="msg-error" v-if="validErrors.email">{{validErrors.email}}</p>
      </div>

      <div class="field">
        <label for="password" class="field-label">비밀번호</label>
        <input type="password" class="input" id="password" placeholder="비밀번호" v-model="loginForm.password">
        <p class="msg-error" v-if="validErrors.password">{{ validErrors.password }}</p>
      </div>

      <button type="submit" class="btn btn-block">로그인</button>
    </form>
    <p class="link-row">아직 계정이 없으신가요? <RouterLink to="/sign-up">회원가입</RouterLink></p>
  </main>
</template>
