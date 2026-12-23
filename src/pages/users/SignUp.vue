<script setup>
import { ref, watch } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import signUpValidator from '../../utils/vaidator/domain/users/signUpValidator';
import myAxios from '../../api/myAxios';

const router = useRouter();

const selectedFile = ref(null);
const previewProfile = ref(null);
const signUpForm = ref({
  email: '',
  password: '',
  confirmPassword: '',
  nickname: '',
  profile: '',
});
const errors = ref({
  email: '',
  password: '',
  confirmPassword: '',
  nickname: '',
  profile: '',
});

const handleChangeProfile = (e) => {
  // ?: optional chaining - event 객체안에 target이 있으면 접근, 없으면 target자체에 접근 하지않는다
  if(e.target?.files && e.target.files.length > 0) {
    selectedFile.value = e.target.files[0];
  } else {
    selectedFile.value = null;
  }
}

const handleSubmit = async () => {
  // 유효성 검사 - 그 결과를 errors에 담는다
  errors.value.email = signUpValidator.email(signUpForm.value.email);
  errors.value.password = signUpValidator.password(signUpForm.value.password);
  errors.value.confirmPassword = signUpValidator.confirmPassword(signUpForm.value.password, signUpForm.value.confirmPassword);
  errors.value.nickname = signUpValidator.nickname(signUpForm.value.nickname);
  errors.value.profile = signUpValidator.profile(selectedFile.value);
  
  if(Object.values(errors.value).some(val => val)) {
    return;
  }

  // API 호출 처리 속행
  try {
    //Form Data 생성
    const formData = new FormData();
    formData.append('file', selectedFile.value);

    // Axios Config 셋팅
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    }

    // 파일 업로드 처리
    // myAxios 기본 컨텐츠타입이 json 파일 업로드는 멀티파트폼데이터로 해야한다 -> 별도 설정 필요
    const response = await myAxios.post('/api/files/users/profiles',formData,config);
    signUpForm.value.profile = response.data.payload.fileUri; 

  } catch(error) {
    console.error(error);
  
  }

  // 회원 가입 API 호출
  try{
    const response = await myAxios.post('/api/users/sign-up', signUpForm.value);
    alert('회원가입에 성공했습니다.');
    router.replace('/login');
  } catch(error) {
    console.error('회원가입API 에러', error);
  }
}

// 파일 변경 감시자  - watcher
// 선택한 파일이 변경될 때 실행
watch(selectedFile, () => {
  if (previewProfile.value) {
    // 이전에 생성한 임시 URL 해제
    URL.revokeObjectURL(previewProfile.value);
  }

  // 파일이 있으면 임시 URL 생성, 없으면 null
  previewProfile.value = selectedFile.value
    ? URL.createObjectURL(selectedFile.value)
    : null;
});
</script>

<template>
  <main class="page page-narrow stack">
    <h2 class="hero-logo">Meerkatgram</h2>

    <form class="form" @submit.prevent="handleSubmit">
      <div class="field">
        <label for="email" class="field-label">이메일</label>
        <input class="input" type="email" id="email" placeholder="user@example.com" v-model="signUpForm.email">
        <p class="msg-error" v-if="errors.email">{{ errors.email }}</p>
      </div>
      <div class="field">
        <label for="password" class="field-label">비밀번호</label>
        <input class="input" type="password" id="password" placeholder="비밀번호" v-model="signUpForm.password">
        <p class="msg-error" v-if="errors.password">{{ errors.password }}</p>
      </div>
      <div class="field">
        <label for="confirmPassword" class="field-label">비밀번호 확인</label>
        <input class="input" type="password" id="confirmPassword" placeholder="비밀번호 확인" v-model="signUpForm.confirmPassword">
        <p class="msg-error" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</p>
      </div>
      <div class="field">
        <label for="nickname" class="field-label">닉네임</label>
        <input class="input" type="text" id="nickname" placeholder="닉네임" v-model="signUpForm.nickname">
        <p class="msg-error" v-if="errors.nickname">{{ errors.nickname }}</p>
      </div>
      <div class="field">
        <label for="profile" class="field-label">프로필 이미지</label>
        <input type="file" id="profile" accept="image/*" @change="handleChangeProfile">
        <p class="msg-error" v-if="errors.profile">{{ errors.profile }}</p>
      </div>

      <div class="profile-preview" v-if="selectedFile">
        <img class="avatar avatar-lg" :src="previewProfile" alt="프로필 이미지 미리보기">
      </div>

      <button class="btn btn-block" type="submit">회원가입</button>
    </form>
    <p class="link-row">이미 계정이 있으신가요? <RouterLink to="/login">로그인</RouterLink></p>
  </main>
</template>
