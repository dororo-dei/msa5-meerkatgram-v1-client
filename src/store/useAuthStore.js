import { defineStore } from "pinia";
import { ref } from "vue";
import myAxios from "../api/myAxios";

// defineStore: Pinia에서 스토어를 정의하고, 그 스토어를 사용할 수 있는 함수를 만들어 주는 함수
export const useAuthStore = defineStore('authStore', () => {
  // 1. State - 모든 컴포넌트가 공유하는 중앙 데이터
  // : 프로그램의 현재 상태를 나타내는 데이터

  // 로그인 여부 저장: false는 로그아웃, true는 로그인 상태
  const isLoggedIn = ref(false);

  // 서버에서 발급받은 액세스 토큰 저장 (String)
  const accessToken = ref('');

  // 로그인한 사용자의 정보 저장: 초기에는 사용자 정보가 없으므로 null (Object)
  const userInfo = ref(null);

  // 토큰 재발급 시도 여부 플래그: 화면을 불러온 후 토큰 재발급을 한 번이라도 시도했는지 기록하는 값
  // false: 아직 재발급을 시도하지 않음
  // true: 재발급을 한 번 이상 시도함
  const isReissued = ref(false);

  // 2. Getters: State를 기반으로 계산된 파생 데이터

  // 3. Actions: State를 변경하거나 비지니스 로직 처리를 담당하는 메소드

  // 3-1. 로그아웃 시 초기화하는 로직
  const clearAuthStore = () => {
    isLoggedIn.value = false;
    accessToken.value = '';
    userInfo.value = null;
  }

  // 3-2. 로그인 결과를 State에 저장하는 메소드
  /**
   * 로그인 결과를 State에 저장하는 메소드
   * @param {object} newUserInfo 
   * @param {string} newAccessToken 
   */
  const setAuthState = (newUserInfo, newAccessToken) => {
    userInfo.value = newUserInfo;
    accessToken.value = newAccessToken;
    isLoggedIn.value = true;
  }

  const reissue = async () => {
    try{
      const response = await myAxios.post('/api/auth/reissue-token');
      accessToken.value = response.data.payload.accessToken;
      userInfo.value = response.data.payload.user;
      isLoggedIn.value = true;
    } catch(error) {
      console.error(error);
    } finally {
      // isReissued: 토큰 재발급 요청의 성공·실패와 관계없이, 요청을 한 번이라도 시도했는지 기록하는 플래그
      isReissued.value = true;
    }
  }

  // 반환을 위한 객체 형태로 return
  return {
    // State
    isLoggedIn,
    accessToken,
    userInfo,
    isReissued,

    // Getters

    // Actions
    clearAuthStore,
    setAuthState,
    reissue,
  }
});
