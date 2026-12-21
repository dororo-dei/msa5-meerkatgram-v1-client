import axios from "axios";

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

// TODO: 인터셉터 처리 22일에 진행

export default myAxios;
