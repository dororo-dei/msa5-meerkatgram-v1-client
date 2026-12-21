import { createRouter, createWebHistory } from "vue-router";
import PostIndex from "../pages/posts/PostIndex.vue";
import CustomError from "../pages/errors/CustomError.vue";
import SignUp from "../pages/users/SignUp.vue";
import Login from "../pages/auth/Login.vue";
import PostShow from "../pages/posts/PostShow.vue";
import { useAuthStore } from "../store/useAuthStore.js";

/**
 * route의 접근 권환 정보 생성
 * @param {boolean} requiresAuth 반드시 로그인해야 열 수 있는 화면인지 (true: 로그인 필요)
 * @param {boolean} isGuestOnly  반드시 로그인 하지 않아야 열 수 있는 화면인지 (true: 비로그인 전용)
 * @returns {{requiresAuth: boolean, isGuestOnly: boolean}} meta
 */
const createRouteMeta = (requiresAuth, isGuestOnly) => {
  return {
    requiresAuth,
    isGuestOnly
  }
}

const routes= [
  {
    path: '/',
    // 'path'로 설정된 경로로 이동할 때, 'redirect'에 설정된 경로로 재연결 시켜주는 속성
    redirect: '/posts', 
    meta: createRouteMeta(false, false),
  },
  // ----------
  // 인증 관련💜
  // ----------
  {
    path: '/login',
    component: Login,
    meta: createRouteMeta(false, true),
  },
  // ----------
  // 유저 관련💜
  // ----------
  {
    path: '/sign-up',
    component: SignUp,
    meta: createRouteMeta(false, true),
  },
  // ------------
  // 게시글 관련💜
  // ------------
  {
    path: '/posts', // 라우팅 경로 설정
    component: PostIndex, // 해당 경로로 이동할 때 렌더링 할 컴포넌트 지정
    meta: createRouteMeta(false, false),
  },
  {
    path: '/posts/:id',
    component: PostShow,
    meta: createRouteMeta(true, false),
  },
  // ------------
  // 에러 관련💜
  // ------------
  {
    path: '/errors',
    component: CustomError,
    meta: createRouteMeta(false, false),
  },
];

// 라우터 인스턴스 생성
const router = createRouter({
  history: createWebHistory(), // 주소 이동 방식
  routes, // 값과 속성명이 동일하다면 생략가능 / 경로와 화면을 연결한 규칙
});

// 네비게이션 가드: Vue Router에서 각 네비게이션들에 특정 로직을 실행하고 싶을 때
// .beforeEach란? 해당 path의 탐색 후 일치하는 걸 찾은 후 컴포넌트로 이동하기 전 .beforeEach의 ()파라미터의 처리를 실행
// : 페이지 이동이 완료되기 전에 실행하도록 등록되는 메서드
router.beforeEach(async (to, from, next) => {
  // authStore 가져오기 - scope 의 개념때문에 콜백함수 내부에서 작성
  // 만약 밖에다가 선언한다면 글로벌 영역에 있다면 스토어가 읽혀지기 전이라 접근 자체가 안된다
  const authStore = useAuthStore();

  // AccessToken(인증)이 없을 때 && 토큰 재발급 시도를 한번도 하지 않았을 때 -> 토큰 재발급 요청 시도
  if(!authStore.isLoggedIn && !authStore.isReissued) {
    await authStore.reissue();
  }

  // 인증이 필요한 페이지인데, 로그인이 안된 경우 -> 로그인 페이지로 이동
  if(to.meta.requiresAuth && !authStore.isLoggedIn) {
    // 토큰 재발급 처리가 실패해도 오류처리를 하지않고, 비로그인 상태로 후속 처리 진행
    return next({ path: '/login' });
  }

  // 게스트만 접근 가능한 페이지인데, 로그인 중인 경우 -> 메인페이지로 이동
  if(to.meta.isGuestOnly && authStore.isLoggedIn) {
    return next({ path: '/posts' })
  }

  // 나머지는 통과
  next();
});

export default router;
