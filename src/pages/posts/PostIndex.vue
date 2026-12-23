<script setup>
import { onBeforeMount, ref } from 'vue';
import { RouterLink } from 'vue-router';
import myAxios from '../../api/myAxios';

const posts = ref([]);
const nextPage = ref(0);
const hasNext = ref(true);

const getPagination = async() => {
  try {
    const params = {
      page: nextPage.value,
    };
    // 도메인을 안넣어두면 baseURL 세팅해둔걸(백엔드 도메인) 앞에 붙여둠
    // 만약 안했다? 브라우저에 있는 기본 오리진(프론트엔드 도메인)이 앞에 붙는다
    const response = await myAxios.get('/api/posts', {params});
    posts.value.push(...response.data.payload.posts);
    nextPage.value = response.data.payload.page + 1;
    hasNext.value = response.data.payload.hasNext;

    console.log(response);
  } catch (error) {
    console.error(error); 
  }
}

// ===================
// 라이프 사이클 훅스 🔍
// 목적: 서버와 통신해서 데이터를 받아오고 그 데이터를 특정 변수에 세팅
// ===================
onBeforeMount(getPagination);
</script>

<template>
  <main class="page">
    <div class="post-grid">
      <div v-for="post in posts" :key="post.id">
        <RouterLink class="post-thumb" :to="`/posts/${post.id}`">
          <img :src="post.image" :alt="post.id">
        </RouterLink>
      </div>



    </div>
    <div class="more">
      <button 
      v-if="hasNext"
      class="btn btn-outline"
      @click="getPagination()"
      >더 보기</button>
    </div>
  </main>
</template>

<style scoped>

.post-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-2);
}
.post-thumb {
  display: block;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
}
.post-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: var(--color-surface);
}
.more {
  display: flex;
  justify-content: center;
  margin-top: var(--space-5);
}

/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-3);
  }
}
</style>
