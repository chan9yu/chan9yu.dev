# chan9yu's dev blog

Next.js 16 App Router와 MDX로 만든 개인 개발 블로그입니다. 글은 Git 서브모듈로 따로 관리하고, 콘텐츠 페이지는 빌드할 때 미리 만듭니다.

[![Release](https://img.shields.io/github/v/release/chan9yu/dev-blog?logo=github&color=blue)](https://github.com/chan9yu/dev-blog/releases/latest)
[![Node.js](https://img.shields.io/badge/Node.js-26-green.svg)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-12-orange?logo=pnpm&logoColor=white)](https://pnpm.io)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**[chan9yu.dev](https://chan9yu.dev)**

## 기술 구성

| 영역       | 사용 기술                                             |
| ---------- | ----------------------------------------------------- |
| 프레임워크 | Next.js 16 App Router, Turbopack 빌드, React Compiler |
| UI         | React 19, Tailwind CSS 4, next-themes, lucide-react   |
| 언어       | TypeScript 6 strict                                   |
| 콘텐츠     | MDX, Shiki 코드 하이라이팅                            |
| 검증       | Zod (frontmatter 스키마 검증)                         |
| 테스트     | Vitest, React Testing Library, MSW, Playwright        |
| 런타임 API | Upstash Redis (조회수)                                |
| 품질 도구  | ESLint, Prettier, Lefthook                            |
| 저장소     | pnpm 워크스페이스, Turborepo 2                        |

## 구조

블로그와 포트폴리오, 포트폴리오 잠금 화면을 pnpm 워크스페이스와 Turborepo로 관리합니다. 블로그 앱(`apps/blog/`)의 라우트는 `app/`에 둡니다. `src/app/routes/`에서 화면을 조립하고 `src/app/api-routes/`에서 응답을 만듭니다. 기능별 코드는 `src/features/`에, 여러 기능이 함께 쓰는 코드는 `src/shared/`에 둡니다.

자세한 규칙과 디렉토리 구성은 [CONTRIBUTING.md](./CONTRIBUTING.md)에 있습니다.

## 설계 결정

**콘텐츠 페이지는 미리 만듭니다.** 검색은 브라우저에서 처리합니다. 조회수 집계와 공유 카드 생성, 포트폴리오 접근 확인은 요청을 받을 때 처리합니다.

**조회수는 실패해도 페이지를 막지 않습니다.** 저장소가 없거나 장애가 나면 0을 보여주고 기록은 건너뜁니다. 조회수 API 호출 자체가 실패하면 숫자 대신 대시를 띄웁니다.

**글은 별도 저장소에 둡니다.** `contents/`를 서브모듈로 분리해 소스 코드와 글의 커밋 이력이 섞이지 않습니다.

**주소 규칙은 영역마다 다릅니다.** 포스트 주소는 도구와 CDN 호환을 위해 영문 소문자와 숫자, 하이픈만 씁니다. 태그와 시리즈는 한글을 허용하되 공백을 하이픈으로 바꿉니다.

**테스트 이름에 실패의 의미를 담습니다.** 테스트가 실패했을 때 어떤 기능에 문제가 있는지 이름만 보고 알 수 있게 씁니다. Testing Trophy를 따르되 테스트 종류별 비율은 정하지 않습니다.

## 문서

| 문서                                            | 내용                            |
| ----------------------------------------------- | ------------------------------- |
| [product/PRD.md](./docs/product/PRD.md)         | 무엇을 왜 만드는지, 범위와 목표 |
| [product/SPEC.md](./docs/product/SPEC.md)       | 기능이 정확히 어떻게 동작하는지 |
| [product/ROADMAP.md](./docs/product/ROADMAP.md) | 아직 하지 않은 것과 뺀 것       |
| [ui/DESIGN.md](./docs/ui/DESIGN.md)             | 디자인 방향, 톤과 색            |
| [ui/DESIGN-SPEC.md](./docs/ui/DESIGN-SPEC.md)   | 화면별 배치와 상태              |
| [release/RUNBOOK.md](./docs/release/RUNBOOK.md) | 배포 절차와 장애 대응           |
| [release/SEO.md](./docs/release/SEO.md)         | 코드 밖에서 하는 검색 유입 작업 |
| [CHANGELOG.md](./CHANGELOG.md)                  | 버전별 변경 내역                |

## 배포

Vercel은 `main`에 병합하면 프로덕션에 배포하고 `develop`으로 PR을 열면 미리보기를 만듭니다.

Vercel은 `apps/blog`에서 `pnpm build:vercel`을 실행합니다. 빌드 결과는 `apps/blog/.next/`에 저장합니다. 로컬에서는 `pnpm build`로 전체 앱을 빌드합니다. SEO 규칙을 어기면 로컬에서도 빌드가 멈춥니다. 배포와 같은 기준으로 글 스키마까지 검사하려면 `pnpm --filter @dev-blog/blog build:strict`를 실행하세요.

## 개발 참여

환경 설정과 명령어, 코드 규약, Git 워크플로우는 [CONTRIBUTING.md](./CONTRIBUTING.md)에 정리했습니다.

## 라이선스

MIT License. 자세한 내용은 [LICENSE](./LICENSE)를 참조하세요.
