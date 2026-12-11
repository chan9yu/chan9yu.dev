# 개발 가이드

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
| `pnpm test`          | 공용 패키지(`packages/mdx`, `packages/ui`)의 Vitest 테스트       |
| `pnpm test:e2e`      | Playwright 브라우저 테스트                                       |
| `pnpm check`         | 커밋 전 검사 일괄 실행                                           |
| `pnpm harness:sync`  | `.agents/` 원본을 도구 폴더로 복사                               |

블로그 앱에만 있는 스크립트는 `pnpm --filter @dev-blog/blog`를 앞에 붙여 돌립니다.

| 스크립트       | 설명                                          |
| -------------- | --------------------------------------------- |
| `start`        | 빌드 결과 실행                                |
| `build:strict` | frontmatter SEO 게이트 포함. 배포와 같은 조건 |
| `test:e2e:ui`  | Playwright UI 모드                            |
| `validate:seo` | 빌드 없이 frontmatter SEO 규칙만 검사         |

## 프로젝트 구조

블로그의 `apps/blog/src/app/`에는 Next.js가 읽는 파일만 둡니다. 한 라우트에서만 쓰는 코드도 `src/features/`에 두고 여러 기능이 함께 쓰는 코드는 `src/shared/`에 둡니다. 기능끼리 직접 가져오지 않고 라우트에서 연결합니다.

폴더와 import 규칙은 [블로그](.agents/rules/architecture.md)와 [포트폴리오와 잠금 화면](.agents/rules/portfolio-architecture.md)에서 확인하세요. 공용 버튼은 `@dev-blog/ui`에서 가져옵니다.

### Next.js와 TypeScript 사용 기준

2026년 12월 21일에 공식 문서와 이 저장소의 설정을 대조했습니다.

- 페이지와 레이아웃은 [서버 컴포넌트](https://nextjs.org/docs/app/getting-started/server-and-client-components)로 작성합니다. 클릭이나 브라우저 API가 필요한 컴포넌트에만 `"use client"`를 붙입니다.
- 블로그의 `type:check`는 `tsc --noEmit`을 실행합니다. 라우트 타입만 다시 만들려면 [`next typegen`](https://nextjs.org/docs/app/api-reference/cli/next#next-typegen-options)을 씁니다. 페이지에는 `PageProps`, 레이아웃에는 `LayoutProps`, 라우트 핸들러에는 `RouteContext`를 씁니다. 경로에 맞춰 타입을 지정하고 `params`는 `await`로 읽습니다.
- 글 본문과 [메타데이터](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)가 같은 MDX 파일을 읽을 때는 두 함수가 모듈 최상위에서 정의한 `cache` 함수를 함께 씁니다. 한 요청에서 같은 글을 두 번 파싱하지 않도록 합니다.
- 프로덕션 빌드에서는 [`compiler.defineServer`](https://nextjs.org/docs/architecture/nextjs-compiler#define-replacing-variables-during-build)로 공개 글 요약만 서버 코드에 넣습니다. 홈은 한 시간마다 인기 글을 갱신할 때 이 목록을 사용합니다. 원문과 비공개 글은 목록에 넣지 않습니다.
- 목록의 첫 썸네일에는 `loading="eager"`를 지정합니다. 글 상세 화면처럼 본문을 읽기 전부터 불러올 이미지가 정해져 있다면 [`next/image`의 `preload`](https://nextjs.org/docs/app/api-reference/components/image#preload)를 씁니다. Next.js 16부터 `priority`는 사용을 권장하지 않습니다.
- 타입만 가져올 때는 `import type`을 씁니다. 공통 설정에서 [`verbatimModuleSyntax`](https://www.typescriptlang.org/tsconfig/verbatimModuleSyntax.html)를 켰으므로 `type`을 붙이지 않은 import는 자바스크립트에도 남습니다.

## AI 협업 설정

[하네스 안내](.agents/README.md)에 따라 `.agents/` 원본을 고친 뒤 `pnpm harness:sync`로 복사본을 갱신합니다.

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

컴포넌트는 `function`으로 선언하고 컴포넌트와 훅 안의 이벤트 처리 함수는 `const handleX = () => {}`처럼 화살표 함수로 선언합니다.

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
- 서로 다른 입력 조합을 구분할 때는 유니온 타입을 씁니다. `InputProps`는 `PillInputProps`(`pill-input.tsx`)와 `InsetInputProps`(`inset-input.tsx`)를 묶은 유니온입니다.
- 일반 데이터 모델에는 기존처럼 `interface`를 쓸 수 있습니다.

컴포넌트 파일 하나에는 `export function` 컴포넌트 하나를 두고 그 바로 위에 props 타입을 선언합니다. 파일 안에서만 쓰는 작은 보조 컴포넌트도 같은 폴더의 다른 파일로 나눕니다. 훅은 `use-*.ts`, 공용 상수와 변환 함수는 따로 둡니다. Tailwind 클래스는 `className`에 인라인으로 씁니다. 화살표 함수 컴포넌트와 `export default`는 쓰지 않습니다. Next.js가 `export default`를 요구하는 라우트 파일과 설정 파일, `.storybook/`만 예외입니다.

공용 컴포넌트의 폴더 구성과 `tv` 사용법은 [UI 패키지](packages/ui/README.md#컴포넌트-폴더)를 따릅니다.

블로그와 `packages/ui`에서는 이 규칙을 lint가 확인합니다(`@dev-blog/eslint-config/conventions`). 파일당 컴포넌트 하나는 `react/no-multi-comp`, 함수 선언 컴포넌트는 `react/function-component-definition`, `export default` 금지는 `import/no-default-export`, 파일과 폴더 이름은 `eslint-plugin-check-file`, 식별자 표기는 `@typescript-eslint/naming-convention`이 봅니다. 모듈 상수가 정말 바뀌지 않는지와 `on`, `handle` 이름, 파일 이름과 내보내는 이름의 대응은 리뷰에서 봅니다. 포트폴리오와 잠금 앱에는 아직 켜지 않았습니다.

## 커밋 전 확인

`pnpm check`를 실행합니다. UI를 바꿨다면 `pnpm test:e2e`도 실행합니다. 검사에 실패하면 테스트나 lint 규칙을 끄지 말고 원인을 고칩니다.

브랜치와 커밋 메시지, Git 훅, 병합 절차는 [릴리스 규약](docs/release/BRANCHING.md)을 따릅니다.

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

시리즈에는 `series`와 `seriesOrder`를 함께 적고 `contents/series/{series}.md`에 제목과 설명을 씁니다. 태그와 시리즈 이름에는 한글을 써도 됩니다. 공백은 하이픈으로 바꾸고 특수문자는 빼세요. [발행 전 확인](docs/release/SEO.md#발행-전-확인)에 따라 글을 검사합니다.

본문 제목은 `#`부터 씁니다. 블로그가 본문 제목을 한 단계씩 내려 `#`을 h2로 그리고, 페이지의 h1에는 frontmatter의 `title`을 씁니다. 목차에는 `#`부터 `###`까지 들어갑니다. 코드 블록에는 언어를 반드시 표시하고, 이미지에는 대체 텍스트를 넣습니다.

## 환경 변수

로컬 설정은 `apps/blog/.env.example`을 보고 `apps/blog/.env.local`에 적습니다. 조회수에는 Upstash 변수 두 개가 필요합니다. 블로그에서 포트폴리오 잠금을 풀려면 `PORTFOLIO_PASSWORD`도 설정합니다. [환경 변수 목록](docs/release/RUNBOOK.md#환경-변수)에서 값이 없을 때의 동작을 확인하세요.

화면만 볼 때는 환경 변수 없이 `pnpm dev:portfolio`를 실행합니다. 잠금 화면은 `pnpm --filter @dev-blog/portfolio-lock dev`로 실행하고 `localhost:3201/portfolio/_lock/`에서 확인합니다. 이 서버에는 비밀번호를 확인하는 라우트가 없습니다.
