import { defineConfig } from 'astro/config';

// 저장소 이름을 cssrex.github.io 로 만들면 아래 설정 그대로 https://cssrex.github.io/ 에 배포됩니다.
// 다른 이름으로 만들면 base: '/저장소명' 을 추가해야 합니다.
export default defineConfig({
  site: 'https://cssrex.github.io',
});
