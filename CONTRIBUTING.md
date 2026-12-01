# 개발 가이드

이 저장소에서 코드를 고치거나 글을 추가할 때 필요한 내용을 모았습니다. 프로젝트 소개와 기술 스택은 [README](./README.md)를 보세요.

## 요구 환경

| 항목    | 버전 | 비고                                |
| ------- | ---- | ----------------------------------- |
| Node.js | 26   | `.nvmrc`에 정확한 패치 고정         |
| pnpm    | 12   | `packageManager` 필드가 버전을 결정 |

`nvm`을 쓴다면 `.nvmrc`가 버전을 잡아줍니다.

```bash
nvm use
```

Corepack을 설치했다면 다음 명령으로 활성화하세요. 루트 `package.json`의 `packageManager` 필드를 읽어 정확한 버전을 씁니다.

```bash
corepack enable
```

## 시작하기

글을 빌드하려면 비공개 저장소 `chan9yu/dev-blog-archive`를 읽을 권한이 필요합니다. 저장소를 복제할 때 `contents` 서브모듈도 함께 받습니다.

```bash
git clone --recurse-submodules https://github.com/chan9yu/dev-blog.git
cd dev-blog
pnpm install
pnpm dev
```

개발 서버는 `http://localhost:3100`에서 열립니다. Playwright는 기본적으로 이 서버를 재사용합니다. 별도 포트에서 테스트할 때는 `PLAYWRIGHT_PORT=3110 pnpm test:e2e`처럼 포트를 지정합니다.

이미 클론해 둔 저장소에 서브모듈만 채우려면 다음을 실행합니다.

```bash
git submodule update --init --recursive
```

## 명령어

저장소 루트에서 돌립니다. 검사와 빌드는 turbo가 패키지마다 실행하고 결과를 캐시합니다.

| 명령어               | 설명                                                             |
| -------------------- | ---------------------------------------------------------------- |
| `pnpm dev`           | 포트폴리오와 잠금 화면 빌드 후 블로그 개발 서버 실행 (포트 3100) |
| `pnpm dev:portfolio` | 포트폴리오 개발 서버 (`localhost:3200/portfolio/`)               |
| `pnpm build`         | 프로덕션 빌드                                                    |
| `pnpm type:check`    | 타입 검사                                                        |
| `pnpm lint`          | ESLint로 코드 규칙과 기능 간 의존 관계 검사                      |
| `pnpm format`        | Prettier로 포매팅                                                |
| `pnpm format:check`  | 파일을 수정하지 않고 Prettier로 검사                             |
| `pnpm test`          | Vitest 단위 테스트와 통합 테스트                                 |
| `pnpm test:e2e`      | Playwright 브라우저 테스트                                       |
| `pnpm check`         | 커밋 전 검사 일괄 실행                                           |
| `pnpm harness:sync`  | `.agents/` 원본을 도구 폴더로 복사                               |

블로그 앱에만 있는 스크립트는 `pnpm --filter @dev-blog/blog`를 앞에 붙여 돌립니다.

| 스크립트        | 설명                                          |
| --------------- | --------------------------------------------- |
| `start`         | 빌드 결과 실행                                |
| `build:strict`  | frontmatter SEO 게이트 포함. 배포와 같은 조건 |
| `test:watch`    | Vitest 감시 모드                              |
| `test:coverage` | 커버리지 리포트                               |
| `test:e2e:ui`   | Playwright UI 모드                            |
| `validate:seo`  | 빌드 없이 frontmatter SEO 규칙만 검사         |

## 프로젝트 구조

pnpm 워크스페이스와 Turborepo로 묶은 저장소입니다. 블로그 앱은 `apps/blog`에 있고, ESLint와 TypeScript 설정은 `tools/`의 패키지를 앱이 가져다 씁니다. 블로그와 포트폴리오가 함께 쓰는 코드는 `packages/`에 둡니다. Prettier 설정은 저장소 루트에 하나만 둡니다.

```
apps/blog/               블로그 앱 (Next.js)
apps/portfolio/          포트폴리오 (Vite와 React)
apps/portfolio-lock/     포트폴리오 잠금 화면 (Vite와 React)
packages/ui/             포트폴리오와 잠금 화면이 함께 쓰는 디자인 시스템
packages/mdx/            앱이 함께 쓰는 MDX 처리 (frontmatter 검증, 목차, 플러그인)
tools/
├── eslint-config/       앱이 함께 쓰는 ESLint flat config
└── typescript-config/   앱이 함께 쓰는 tsconfig
contents/                MDX 콘텐츠 (Git 서브모듈, 저장소 루트)
docs/                    문서 (product, ui, release)
scripts/                 서브모듈 받기와 커밋 템플릿
```

블로그의 경로는 `apps/blog/`를 기준으로 읽습니다.

| 경로                  | 역할                                                           |
| --------------------- | -------------------------------------------------------------- |
| `app/`                | Next.js App Router의 라우트 파일에서 구현을 내보냅니다         |
| `src/app/routes/`     | 여러 기능을 조합해 화면을 만듭니다                             |
| `src/app/api-routes/` | 조회수 API와 RSS 등 요청에 대한 응답을 만듭니다                |
| `src/app/styles/`     | 전역 스타일과 디자인 토큰을 정의합니다                         |
| `src/features/`       | 포스트, 검색, 댓글 등 기능별로 코드를 모읍니다                 |
| `src/shared/`         | 여러 기능이 함께 쓰는 컴포넌트와 타입, 설정, 유틸리티를 둡니다 |
| `e2e/`                | Playwright로 브라우저 동작을 확인합니다                        |
| `scripts/`            | 빌드 전에 글을 검사하고 이미지를 복사합니다                    |

`src/app/`에서는 기능과 공용 코드를 모두 가져올 수 있습니다. 기능끼리는 서로 가져오지 않습니다. 여러 기능을 연결할 때는 화면이나 응답을 만드는 곳에서 필요한 값을 넘깁니다. 공용 코드는 앱이나 기능에 의존하지 않습니다.

구현 파일에서 직접 가져옵니다. 예를 들어 버튼은 `@/shared/components/button`에서 가져옵니다. 여러 파일의 내보내기를 모은 배럴 파일은 만들지 않습니다. ESLint가 의존 방향을 검사합니다.

### Next.js와 TypeScript 사용 기준

2026년 12월 21일에 공식 문서와 이 저장소의 설정을 대조했습니다.

- 페이지와 레이아웃은 [서버 컴포넌트](https://nextjs.org/docs/app/getting-started/server-and-client-components)로 작성합니다. 클릭이나 브라우저 API가 필요한 컴포넌트에만 `"use client"`를 붙입니다.
- `pnpm type:check`는 [`next typegen`](https://nextjs.org/docs/app/api-reference/cli/next#next-typegen-options)으로 라우트 타입을 먼저 만듭니다. 페이지에는 `PageProps`, 레이아웃에는 `LayoutProps`, 라우트 핸들러에는 `RouteContext`를 씁니다. 경로에 맞춰 타입을 지정하고 `params`는 `await`로 읽습니다.
- 글 본문과 [메타데이터](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)가 같은 MDX 파일을 읽을 때는 두 함수가 모듈 최상위에서 정의한 `cache` 함수를 함께 씁니다. 한 요청에서 같은 글을 두 번 파싱하지 않도록 합니다.
- 프로덕션 빌드에서는 [`compiler.defineServer`](https://nextjs.org/docs/architecture/nextjs-compiler#define-replacing-variables-during-build)로 공개 글 요약만 서버 코드에 넣습니다. 홈은 한 시간마다 인기 글을 갱신할 때 이 목록을 사용합니다. 원문과 비공개 글은 목록에 넣지 않습니다.
- 목록의 첫 썸네일에는 `loading="eager"`를 지정합니다. 글 상세 화면처럼 본문을 읽기 전부터 불러올 이미지가 정해져 있다면 [`next/image`의 `preload`](https://nextjs.org/docs/app/api-reference/components/image#preload)를 씁니다. Next.js 16부터 `priority`는 사용을 권장하지 않습니다.
- 타입만 가져올 때는 `import type`을 씁니다. 공통 설정에서 [`verbatimModuleSyntax`](https://www.typescriptlang.org/tsconfig/verbatimModuleSyntax.html)를 켰으므로 `type`을 붙이지 않은 import는 자바스크립트에도 남습니다.

## AI 협업 설정

저장소 루트의 `AGENTS.md`와 `.agents/`, `.claude/`, `.codex/`는 AI 코딩 도구가 읽는 파일입니다. 사람이 쓰는 코드는 여기 없습니다.

원본은 `.agents/`에 두고 `.claude/`와 `.codex/`에는 생성기가 만든 복사본을 둡니다. 룰이나 스킬을 고쳤으면 `pnpm harness:sync`로 복사본을 맞추고 같은 커밋에 넣습니다. 커밋할 때 lefthook이 원본과 복사본이 같은지 봅니다. 자세한 규약은 [.agents/README.md](./.agents/README.md)에 있습니다.

## 코드 규약

- 식별자는 영어로, 주석과 커밋 메시지, 문서는 한국어로 씁니다.
- 주석은 기본적으로 쓰지 않습니다. 코드가 무엇을 하는지는 이름과 타입으로 드러내고, 코드만 봐서는 알 수 없는 제약이나 회귀를 막는 이유가 있을 때만 남깁니다.
- UI 컴포넌트는 직접 만듭니다. shadcn/ui와 Radix를 쓰지 않습니다. 컴포넌트 목록은 [DESIGN.md](./docs/ui/DESIGN.md)에 정리돼 있습니다.
- 아이콘은 lucide-react로 통일합니다. 브랜드 마크처럼 lucide에 없는 것만 `apps/blog/src/shared/assets/svgs/`에 SVG로 둡니다.
- 실패를 감추는 코드를 넣지 않습니다. try/catch로 빈 값을 돌려주거나 임시 플래그, 의미 없는 setTimeout으로 우회하는 대신 원인을 고칩니다.

### 이름과 props

`apps/blog`, `apps/portfolio`, `apps/portfolio-lock`, `packages/ui`, `packages/mdx`의 `src/`에 모두 적용합니다.

| 대상            | 표기                       | 예시                                                            |
| --------------- | -------------------------- | --------------------------------------------------------------- |
| 폴더와 파일     | kebab-case                 | `side-projects/`, `page-header.tsx`, `use-color-scheme.test.ts` |
| 컴포넌트와 타입 | PascalCase                 | `PageHeader`, `PageHeaderProps`                                 |
| 변수와 함수     | camelCase                  | `initialActiveIndex`, `toProjectFileName`                       |
| 훅              | `use`로 시작하는 camelCase | `useColorScheme`                                                |
| 고정된 설정값   | UPPER_SNAKE_CASE           | `FEEDBACK_DURATION_MS`                                          |

이벤트를 받는 prop은 `onClose`, 직접 처리하는 함수는 `handleClose`처럼 구분합니다. 참과 거짓을 나타내는 이름은 `isPinned`, `hasResults`, `canFocus`처럼 조건을 읽을 수 있게 짓습니다. 시간이나 크기에 단위가 필요하면 `feedbackDurationMs`, `radiusPx`처럼 끝에 붙입니다.

컴포넌트의 props는 같은 파일에서 컴포넌트 바로 위에 `type 컴포넌트명Props`로 선언합니다. 속성이 하나여도 인라인 객체 타입이나 `interface`를 쓰지 않습니다.

```tsx
import type { ReactNode } from "react";

type PropertyListProps = {
	children: ReactNode;
};

export function PropertyList({ children }: PropertyListProps) {
	return <dl className="flex flex-col pt-3.5">{children}</dl>;
}
```

- props가 없는 컴포넌트에는 빈 타입을 만들지 않습니다.
- 여러 컴포넌트가 같은 입력을 받으면 `AppContentProps`처럼 공통 타입을 그대로 씁니다.
- 기본 HTML 속성을 확장할 때는 `ButtonProps`처럼 교차 타입을 씁니다.
- 서로 다른 입력 조합을 구분할 때는 유니온 타입을 씁니다. `InputProps`와 이를 구성하는 `PillInputProps`, `InsetInputProps`처럼 함께 읽어야 하는 타입은 파일 위쪽에 모아 선언합니다.
- 일반 데이터 모델에는 기존처럼 `interface`를 쓸 수 있습니다.

## 커밋 전 확인

커밋하기 전에 `pnpm check`를 통과시킵니다. 타입 검사와 ESLint, Prettier 검사, 테스트, 빌드, 하네스 대조를 차례로 돌리고 하나라도 실패하면 거기서 멈춥니다. UI를 바꿨으면 `pnpm test:e2e`도 돌립니다.

```bash
pnpm check
```

하나라도 실패하면 커밋하지 않습니다. 테스트를 건너뛰거나 lint 규칙을 끄는 방식으로 통과시키지 않습니다.

`pnpm install`을 실행하면 Lefthook이 Git 훅을 설치합니다. 커밋할 때는 저장소 전체에서 ESLint와 Prettier 검사를 실행하고 하네스 원본과 복사본을 대조합니다. 푸시할 때는 타입을 검사합니다.

한 파일에 스테이징된 변경과 스테이징되지 않은 변경이 섞여 있으면(`git status --short`에서 `MM`) 훅이 고친 내용이 유실될 수 있으니 커밋 전에 정리하세요.

## Git 워크플로우

`develop`에서 `feature/{슬러그}` 브랜치를 따서 작업하고 `develop`으로 PR을 엽니다. 커밋 메시지는 `<타입>: <제목>` 형식이고 squash 병합은 쓰지 않습니다. 브랜치와 커밋, 병합, `main`으로 올리는 순서는 [docs/release/BRANCHING.md](./docs/release/BRANCHING.md)에 있습니다.

## 콘텐츠 작성

글은 `contents/posts/{slug}/index.mdx`에 둡니다. 이미지 같은 첨부 파일은 같은 디렉토리의 `images/` 아래에 둡니다.

frontmatter의 `title`과 `description`, `slug`, `date`는 반드시 있어야 합니다.

```yaml
---
title: "제목" # 60자 이내
description: "글에서 다룬 문제와 해결 방법" # 글마다 120자에서 160자로 작성
slug: "post-slug" # 영문 소문자와 숫자, 하이픈만. 디렉토리명과 같아야 한다
date: "2026-08-20"
updated: "2026-08-21" # 선택
tags: ["react", "리액트"] # 선택
series: "시리즈-이름" # 선택
seriesOrder: 2 # series를 쓰면 반드시 함께
thumbnail: "/posts/post-slug/images/thumbnail.png" # 선택
private: false # true면 공개 목록에서 제외
---
```

제목과 설명의 길이는 이 블로그의 편집 기준입니다. 검색 결과에는 검색어에 따라 본문이 나올 수도 있습니다. `pnpm build`는 제목과 설명의 길이, slug 형식과 폴더 이름을 검사합니다. 하나라도 어기면 빌드가 멈춥니다. 빌드 없이 SEO 규칙을 검사하려면 `pnpm --filter @dev-blog/blog validate:seo`를 실행하세요.

`series`와 `seriesOrder`는 둘 다 있거나 둘 다 없어야 합니다. 시리즈를 만들면 `contents/series/{series}.md`에도 `title`과 `description`을 적습니다.

태그와 시리즈 이름에는 한글을 써도 됩니다. 다만 공백은 하이픈으로 바꾸고 특수문자는 넣지 않습니다. 메신저나 SNS에서 링크가 중간에 끊기는 것을 막기 위해서입니다. 포스트 slug에는 한글을 쓰지 않습니다.

본문 제목은 `#`부터 씁니다. 블로그가 본문 제목을 한 단계씩 내려 `#`을 h2로 그리고, 페이지의 h1에는 frontmatter의 `title`을 씁니다. 목차에는 `#`부터 `###`까지 들어갑니다. 코드 블록에는 언어를 반드시 표시하고, 이미지에는 대체 텍스트를 넣습니다.

## 환경 변수

조회수 기능을 로컬에서 켜려면 `apps/blog/.env.local`에 다음을 넣습니다.

```
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

없어도 빌드와 렌더는 정상 동작하고 조회수만 0으로 표시됩니다. 조회수를 확인할 일이 없다면 설정하지 않아도 됩니다.

블로그 개발 서버에서 포트폴리오(`localhost:3100/portfolio`)의 잠금을 풀어 보려면 `PORTFOLIO_PASSWORD`도 넣습니다. 틀린 횟수를 Upstash에 세므로 위의 Upstash 두 변수도 있어야 합니다. 하나라도 없으면 비밀번호 확인이 500으로 실패합니다. 포트폴리오 화면만 만들 때는 `pnpm dev:portfolio`를 쓰고 변수는 필요 없습니다. 잠금 화면의 모양은 `pnpm --filter @dev-blog/portfolio-lock dev`(`localhost:3201/portfolio/_lock/`)로 봅니다. 이 서버에는 비밀번호를 확인하는 라우트가 없어 비밀번호를 넣으면 늘 확인하지 못했다는 문구가 뜹니다.

검색 엔진 소유 확인 변수 `NEXT_PUBLIC_NAVER_SITE_VERIFICATION`은 배포 환경에서만 뜻이 있어 로컬에는 넣지 않아도 됩니다. 구글은 DNS TXT 레코드로 확인돼 있어 변수가 필요 없습니다. 전체 변수 목록은 `apps/blog/.env.example`에 있습니다.
