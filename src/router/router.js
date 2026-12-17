import { createRouter, createWebHistory } from "vue-router";
import PostIndex from "../pages/posts/PostIndex.vue";
import CustomError from "../pages/errors/CustomError.vue";
import SignUp from "../pages/users/SignUp.vue";
import Login from "../pages/auth/Login.vue";
import PostShow from "../pages/posts/PostShow.vue";

const routes= [
  {
    path: '/',
    redirect: '/posts', 
    // 'path'로 설정된 경로로 이동할 때, 'redirect'에 설정된 경로로 재연결 시켜주는 속성
  },
  // ----------
  // 인증 관련💜
  // ----------
  {
    path: '/login',
    component: Login,
  },
  // ----------
  // 유저 관련💜
  // ----------
  {
    path: '/sign-up',
    component: SignUp
  },
  // ------------
  // 게시글 관련💜
  // ------------
  {
    path: '/posts', // 라우팅 경로 설정
    component: PostIndex, // 해당 경로로 이동할 때 렌더링 할 컴포넌트 지정
  },
  {
    path: '/posts/:id',
    component: PostShow,
  },
  // ------------
  // 에러 관련💜
  // ------------
  {
    path: '/errors',
    component: CustomError,
  },
];

// 라우터 인스턴스 생성
const router = createRouter({
  history: createWebHistory(), // 주소 이동 방식
  routes, // 값과 속성명이 동일하다면 생략가능 / 경로와 화면을 연결한 규칙
});

export default router;
