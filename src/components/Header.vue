<script setup>

</script>

<template>
    <header class="header">
      <a class="logo" href="/">Meerkatgram</a>
      <div class="header-actions">
        <button class="btn btn-small btn-outline">로그인</button>
        <button class="btn btn-small">회원가입</button>
      </div>
    </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--width-wide);
  margin: 0 auto;
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--color-border);
}
.logo {
  font-size: 22px;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: -0.02em;
}
.header-actions {
  display: flex;
  gap: var(--space-2);
}
</style>
