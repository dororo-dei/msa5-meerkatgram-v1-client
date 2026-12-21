<script setup>
import Header from './components/Header.vue';
import UserInfo from './components/UserInfo.vue';
</script>

<template>
  <Header />
  <UserInfo />
  <router-view /> <!-- vue-router에서 설정한 컴포넌트를 출력하는 위치 -->
</template>
