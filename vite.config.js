import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173, // 개발용 내장서버 포트 고정
    strictPort: true, // 포트가 이미 사용 중이면 다른 포트로 실행하지 않고, 오류를 발생시키는 옵션
    proxy: {
      // 💡 proxy를 설정할 경우, axios 처리에서 Backend의 Origin을 명확하게 설정하면 안된다!!
      // (Proxy가 동작하려면 브라우저가 현재 열린 프론트엔드 개발 서버로 요청을 보내야 해당 요청을 가로채서 동작)
      // URL의 Path 부분이 '/api'로 시작하는 요청에 대해서 프록시 서버를 거쳐서 요청 보내겠다
      
      '/api' : {
        target: 'http://localhost:8080', // Request를 보낼 대상 서버 Origin
        changeOrigin: true, //Request Header Host 속성의 값을 'target'으로 변경
        secure: false, // SSL 인증서 검증 무시
        // HTTP: 웹에서 요청과 응답을 주고받는 통신 방식
        // HTTPS: HTTP에 암호화를 적용한 통신 방식 (S는 Secure의 약자)
        // SSL 인증서: HTTPS 통신에서 서버의 신원을 확인하고,
        // 클라이언트와 서버가 암호화된 연결을 맺는 데 사용하는 인증서
      }
    }
  }
})
