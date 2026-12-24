# chan9yu's dev blog

Next.js 16 App Router와 MDX로 만든 개인 개발 블로그입니다.
<br />
글은 Git 서브모듈로 따로 관리하고, 콘텐츠 페이지는 빌드할 때 미리 만듭니다.

[![Release](https://img.shields.io/github/v/release/chan9yu/chan9yu.dev?logo=github&color=blue)](https://github.com/chan9yu/chan9yu.dev/releases/latest)
[![Node.js](https://img.shields.io/badge/Node.js-26-green.svg)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-12-orange?logo=pnpm&logoColor=white)](https://pnpm.io)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**[chan9yu.dev](https://chan9yu.dev)**

## 개발

블로그(`apps/blog`)는 Vite로 빌드한 포트폴리오와 잠금 화면을 `/portfolio`에서 제공합니다.
<br />
세 앱은 [디자인 시스템](packages/ui/README.md)을 공유하고 블로그와 포트폴리오는 [MDX 패키지](packages/mdx/README.md)로 글을 읽습니다.
<br />
디자인 시스템의 토큰과 컴포넌트는 [Storybook](https://chan9yu.github.io/chan9yu.dev/)에서 확인하세요.

[개발 가이드](CONTRIBUTING.md)에서 비공개 글 저장소를 받는 방법과 개발 서버 실행 명령을 확인하세요.
<br />
기능 명세와 화면 설계, 배포 절차는 [문서 안내](docs/README.md)에서 확인하세요.

## 라이선스

[MIT License](LICENSE)를 따릅니다.
