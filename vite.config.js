import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173, // 개발용 내장서버 포트 고정
    strictPort: true, // 포트가 이미 사용 중이면 다른 포트로 실행하지 않고, 오류를 발생시키는 옵션
  }
})
