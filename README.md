# chan9yu's dev blog

Next.js 16 App Router와 MDX로 만든 개인 개발 블로그입니다.
<br />
글은 Git 서브모듈로 따로 관리하고, 콘텐츠 페이지는 빌드할 때 미리 만듭니다.

[![Release](https://img.shields.io/github/v/release/chan9yu/chan9yu.dev?logo=github&color=blue)](https://github.com/chan9yu/chan9yu.dev/releases/latest)
[![Node.js](https://img.shields.io/badge/Node.js-26-green.svg)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-12-orange?logo=pnpm&logoColor=white)](https://pnpm.io)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

- **[chan9yu.dev](https://chan9yu.dev)**
- **[storybook docs](https://chan9yu.github.io/chan9yu.dev/)**

## 아키텍처

### 저장소

앱 셋과 공용 패키지 둘을 한 저장소에서 관리합니다.
<br />
글과 포트폴리오 내용은 비공개 저장소에 두고 서브모듈로 연결합니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/architecture-repository-dark.png" />
  <img src="docs/assets/architecture-repository-light.png" alt="공개 저장소의 앱 셋과 공용 패키지 둘, 서브모듈로 연결한 비공개 내용 저장소의 관계를 그린 그림" />
</picture>

### 배포

`main`에 병합하면 Vercel이 내용 저장소를 받아 포트폴리오와 잠금 화면, 블로그 순서로 빌드합니다.
<br />
Storybook은 GitHub Pages에 따로 배포합니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/architecture-deploy-dark.png" />
  <img src="docs/assets/architecture-deploy-light.png" alt="GitHub의 브랜치와 검사, Vercel 빌드 네 단계, 미리보기와 프로덕션 배포를 그린 그림" />
</picture>

### 프로덕션

글 페이지는 빌드할 때 만든 정적 페이지로 응답합니다.
<br />
`/portfolio`는 Route Handler가 쿠키를 확인한 뒤에만 포트폴리오 파일을 내줍니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/architecture-production-dark.png" />
  <img src="docs/assets/architecture-production-light.png" alt="브라우저 요청을 정적 페이지와 함수, /portfolio Route Handler가 나눠 받고 velog와 Upstash Redis로 이어지는 흐름을 그린 그림" />
</picture>

## 개발

세 앱은 [디자인 시스템](packages/ui/README.md)을 공유하고 블로그와 포트폴리오는 [MDX 패키지](packages/mdx/README.md)로 글을 읽습니다.
<br />
디자인 시스템의 토큰과 컴포넌트는 [Storybook](https://chan9yu.github.io/chan9yu.dev/)에서 확인하세요.

[개발 가이드](CONTRIBUTING.md)에서 비공개 글 저장소를 받는 방법과 개발 서버 실행 명령을 확인하세요.
<br />
기능 명세와 화면 설계, 배포 절차는 [문서 안내](docs/README.md)에서 확인하세요.

## 라이선스

[MIT License](LICENSE)를 따릅니다.
