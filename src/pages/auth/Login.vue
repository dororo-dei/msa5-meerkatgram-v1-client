<script setup>
import { ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import loginValidator from '../../utils/vaidator/domain/auth/loginValidator';
import myAxios from '../../api/myAxios';
import { useAuthStore } from '../../store/useAuthStore';

const authStore = useAuthStore(); // authStore 가져오기
const router = useRouter();

const loginForm = ref({
  email: '',
  password: ''
});

const validErrors = ref({
  email: '',
  password: '',
});

const handleSubmit = async() => {
  // 유효성 검사
  validErrors.value.email = loginValidator.email(loginForm.value.email);
  validErrors.value.password = loginValidator.password(loginForm.value.password);

  if(validErrors.value.email || validErrors.value.password) {
    // 유효성 검사 실패시, `handlerSubmit()` 처리 종료
    return;
  }

  // 로그인 API 흐름
  // myAxios.post (1. url: string ,2. data? ,3. config?)
  // ? 의미: 타입스크리트 문법인데 있어도 되고 앖어도 되고라는 의미이다
  try {
    const response = await myAxios.post('/api/auth/login', loginForm.value);
    authStore.setAuthState(response.data.payload.user, response.data.payload.accessToken);

    // router.push('/posts'); // .push: 현재있는 History를 기억하고 다른 페이지로 넘어감
    router.replace('/posts'); // replace(): Web History를 남기지 않고 설정한 페이지로 이동
  } catch(error) {
    console.log(response);
  }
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
