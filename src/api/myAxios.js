import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const myAxios = axios.create({
  // Axios 호출 시, url 가장 앞에 내가 설정한 값을 접두사로 붙인다💜
  baseURL: import.meta.env.VITE_API_SERVER_URL,

  headers: {
    'Content-Type': 'application/json',
  },
  // 크로스 도메인(:서로 다른 도메인)에 요청을 보낼 때,
  // credential 정보를 담아서 보낼지 여부를 설정
  // Credential = 민감한정보
  // credential 정보: Cookies, Header Authorization 항목 등
  withCredentials: true,
});

// Request Interceptor
myAxios.interceptors.request.use((config) => {
  const authStore = useAuthStore();

  // TODO: 엑세스 토큰이 만료 될 시, API 서버로의 요청이 모두 401 에러가 발생한다.
  //  - 새로고침으로 해결은 되나, 유저의 편의성을 위해서 추후 처리 추가 필요

  // 엑세스 토큰이 있으면 Header의 Authorization에 Bearer 토큰을 셋팅
  if(authStore.accessToken) {
    // Bearer만드는 규칙이 뒤에 토큰이 바로 이어져서 작성되어있기 때문에 뒤에 공백하나를 넣어준다
    config.headers.Authorization = `Bearer ${authStore.accessToken}`;
  }

  return config;
});

export default myAxios;
