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

pnpm은 corepack으로 받는 편이 편합니다. 루트 `package.json`의 `packageManager` 필드를 읽어 정확한 버전을 씁니다.

```bash
corepack enable
```

## 시작하기

콘텐츠는 별도 저장소를 서브모듈로 붙입니다. `--recurse-submodules` 없이 클론하면 글이 없는 상태로 빌드가 실패합니다.

```bash
git clone --recurse-submodules https://github.com/chan9yu/dev-blog.git
cd dev-blog
pnpm install
pnpm dev
```

개발 서버는 `http://localhost:3100`에서 열립니다. Next.js 기본값인 3000이 아닙니다.

이미 클론해 둔 저장소에 서브모듈만 채우려면 다음을 실행합니다.

```bash
git submodule update --init --recursive
```

## 명령어

저장소 루트에서 돌립니다. 검사와 빌드는 turbo가 패키지마다 실행하고 결과를 캐시합니다.

| 명령어               | 설명                                               |
| -------------------- | -------------------------------------------------- |
| `pnpm dev`           | 블로그 개발 서버 (포트 3100)                       |
| `pnpm dev:portfolio` | 포트폴리오 개발 서버 (`localhost:3200/portfolio/`) |
| `pnpm build`         | 프로덕션 빌드                                      |
| `pnpm type:check`    | 타입 검사                                          |
| `pnpm lint`          | ESLint                                             |
| `pnpm lint:arch`     | Steiger. FSD 레이어와 슬라이스 경계 검사           |
| `pnpm format`        | Prettier로 포매팅                                  |
| `pnpm format:check`  | Prettier 검사만. 파일을 고치지 않는다              |
| `pnpm test`          | Vitest 단위 테스트와 통합 테스트                   |
| `pnpm test:e2e`      | Playwright 브라우저 테스트                         |
| `pnpm check`         | 아래 커밋 전 확인을 한 번에 돌린다                 |
| `pnpm harness:sync`  | `.agents/` 원본을 도구 폴더로 복사한다             |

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
packages/ui/             앱이 함께 쓰는 디자인 시스템
packages/mdx/            앱이 함께 쓰는 MDX 처리 (frontmatter 검증, 목차, 플러그인)
tools/
├── eslint-config/       앱이 함께 쓰는 ESLint flat config
└── typescript-config/   앱이 함께 쓰는 tsconfig
contents/                MDX 콘텐츠 (Git 서브모듈, 저장소 루트)
docs/                    문서 (product, ui, release)
scripts/                 서브모듈 받기와 커밋 템플릿
```

블로그 앱 안에서는 Next.js 라우팅을 `app/`이 맡고 라우트 파일은 `src/`의 구현을 재노출만 합니다. `pages/`는 README 하나만 두는 폴더입니다. 지우면 Next.js가 `src/pages`를 Pages Router로 잡아 빌드가 멈추므로 그대로 둡니다.

`src/`는 FSD(Feature-Sliced Design) 여섯 레이어로 나뉩니다.

```
apps/blog/
├── app/             Next.js App Router. src/의 구현을 재노출만 한다
├── pages/           README 하나만 둔다. 라우팅하지 않는다
├── src/
│   ├── app/         providers, styles, api-routes 구현, 루트 UI
│   ├── pages/       home, posts, post, tags, tag, series, series-detail, about
│   ├── widgets/     header, footer, mobile-menu, post-list, toc, mdx-content
│   ├── features/    search, views, comments, theme, lightbox
│   ├── entities/    post, tag, series
│   └── shared/      assets, config, lib, seo, test, ui
├── e2e/             Playwright 테스트
└── scripts/         빌드 전 검사와 이미지 복사
```

지켜야 할 규칙은 세 가지입니다.

1. 위 레이어가 아래 레이어만 참조합니다. 도구 둘이 막습니다. 반대 방향 참조와 슬라이스 깊은 import는 eslint의 no-restricted-imports가 에디터에서 잡고, 같은 레이어 슬라이스끼리의 크로스 임포트는 Steiger가 CI에서 잡습니다.
2. 슬라이스 밖에서는 public API(`index.ts`)로만 가져옵니다. 서버 전용 수출은 `index.server.ts`로 분리합니다.
3. entities끼리는 import 대신 구조적 타입으로 경계를 지킵니다.

배럴 파일에는 re-export만 두고 타입이나 상수, 함수를 정의하지 않습니다.

## AI 협업 설정

저장소 루트의 `AGENTS.md`와 `.agents/`, `.claude/`, `.codex/`는 AI 코딩 도구가 읽는 파일입니다. 사람이 쓰는 코드는 여기 없습니다.

원본은 `.agents/`에 두고 `.claude/`와 `.codex/`에는 생성기가 만든 복사본을 둡니다. 룰이나 스킬을 고쳤으면 `pnpm harness:sync`로 복사본을 맞추고 같은 커밋에 넣습니다. 커밋할 때 lefthook이 원본과 복사본이 같은지 봅니다. 자세한 규약은 [.agents/README.md](./.agents/README.md)에 있습니다.

## 코드 규약

- 식별자는 영어로, 주석과 커밋 메시지, 문서는 한국어로 씁니다.
- 주석은 기본적으로 쓰지 않습니다. 코드가 무엇을 하는지는 이름과 타입으로 드러내고, 코드만 봐서는 알 수 없는 제약이나 회귀를 막는 이유가 있을 때만 남깁니다.
- UI 컴포넌트는 직접 만듭니다. shadcn/ui와 Radix를 쓰지 않습니다. 컴포넌트 목록은 [DESIGN.md](./docs/ui/DESIGN.md)에 정리돼 있습니다.
- 아이콘은 lucide-react로 통일합니다. 브랜드 마크처럼 lucide에 없는 것만 `apps/blog/src/shared/assets/icons/`에 SVG로 둡니다.
- 실패를 감추는 코드를 넣지 않습니다. try/catch로 빈 값을 돌려주거나 임시 플래그, 의미 없는 setTimeout으로 우회하는 대신 원인을 고칩니다.

### 포트폴리오와 UI 패키지의 이름과 props

`apps/portfolio`, `apps/portfolio-lock`, `packages/ui`, `packages/mdx`의 `src/`에 적용합니다. `apps/blog`는 기존 표기를 유지합니다.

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
- 여러 컴포넌트가 같은 입력을 받기로 정한 자리에서는 `AppContentProps`처럼 공통 타입을 그대로 씁니다.
- 기본 HTML 속성을 확장할 때는 `ButtonProps`처럼 교차 타입을 씁니다.
- 서로 다른 입력 조합을 구분할 때는 유니온 타입을 씁니다. `InputProps`와 이를 구성하는 `PillInputProps`, `InsetInputProps`처럼 함께 읽어야 하는 타입은 파일 위쪽에 모아 선언합니다.
- 일반 데이터 모델에는 기존처럼 `interface`를 쓸 수 있습니다.

## 커밋 전 확인

커밋하기 전에 `pnpm check`를 통과시킵니다. 타입 검사와 ESLint, Steiger, Prettier 검사, 테스트, 빌드, 하네스 대조를 차례로 돌리고 하나라도 실패하면 거기서 멈춥니다. UI를 바꿨으면 `pnpm test:e2e`도 돌립니다.

```bash
pnpm check
```

하나라도 실패하면 커밋하지 않습니다. 테스트를 건너뛰거나 lint 규칙을 끄는 방식으로 통과시키지 않습니다. 그것은 통과가 아니라 검사를 치운 것입니다.

`pnpm install`을 하면 lefthook이 훅을 겁니다. 커밋할 때 ESLint와 Prettier 검사, 하네스 대조가 돌고, 푸시할 때 타입 검사가 돕니다. 검사는 바뀐 파일만이 아니라 저장소 전체를 봅니다. 다른 데서 넘어온 오류로 커밋이 막히면 그쪽을 먼저 고쳐야 합니다.

한 파일에 스테이징된 변경과 스테이징되지 않은 변경이 섞여 있으면(`git status --short`에서 `MM`) 훅이 고친 내용이 유실될 수 있으니 커밋 전에 정리하세요.

## Git 워크플로우

`develop`에서 `feature/{슬러그}` 브랜치를 따서 작업하고 `develop`으로 PR을 엽니다. 커밋 메시지는 `<타입>: <제목>` 형식이고 squash 병합은 쓰지 않습니다. 브랜치와 커밋, 병합, `main`으로 올리는 순서는 [docs/release/BRANCHING.md](./docs/release/BRANCHING.md)에 있습니다.

## 콘텐츠 작성

글은 `contents/posts/{slug}/index.mdx`에 둡니다. 이미지 같은 첨부 파일은 같은 디렉토리의 `images/` 아래에 둡니다.

frontmatter의 `title`과 `description`, `slug`, `date`는 반드시 있어야 합니다.

```yaml
---
title: "제목" # 60자 이내
description: "검색 결과에 그대로 노출되는 설명" # 120자에서 160자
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

`title` 길이와 `description` 길이, `slug` 형식, `slug`와 디렉토리명 일치는 빌드 단계에서 검사합니다. 어긋나면 `pnpm build`가 실패합니다. 빌드 없이 확인하려면 `pnpm --filter @dev-blog/blog validate:seo`를 쓰세요. `description`을 120자 아래로 쓰면 검색 엔진이 본문에서 아무 문장이나 뽑아 쓰고, 160자를 넘기면 뒤가 잘립니다.

`series`와 `seriesOrder`는 둘 다 있거나 둘 다 없어야 합니다. 하나만 있으면 스키마 검증에서 걸립니다.

태그와 시리즈 이름에는 한글을 써도 됩니다. 다만 공백은 하이픈으로 바꾸고 특수문자는 넣지 않습니다. 메신저나 SNS에서 링크가 중간에 끊기는 것을 막기 위해서입니다. 포스트 slug에는 한글을 쓰지 않습니다.

본문 제목은 `#`부터 씁니다. 블로그가 본문 제목을 한 단계씩 내려 `#`을 h2로 그리고, 페이지의 h1은 frontmatter의 `title`이 씁니다. 목차에는 `#`부터 `###`까지 들어갑니다. 코드블록에는 언어를 반드시 표시하고, 이미지에는 대체 텍스트를 넣습니다.

## 환경 변수

조회수 기능을 로컬에서 켜려면 `apps/blog/.env.local`에 다음을 넣습니다.

```
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

없어도 빌드와 렌더는 정상 동작하고 조회수만 0으로 표시됩니다. 조회수를 확인할 일이 없다면 설정하지 않아도 됩니다.

블로그 개발 서버에서 포트폴리오(`localhost:3100/portfolio`)의 잠금을 풀어 보려면 `PORTFOLIO_PASSWORD`도 넣습니다. 틀린 횟수를 Upstash에 세므로 위의 Upstash 두 변수도 있어야 합니다. 하나라도 없으면 비밀번호 확인이 500으로 실패합니다. 포트폴리오 화면만 만들 때는 `pnpm dev:portfolio`를 쓰고 변수는 필요 없습니다. 잠금 화면의 모양은 `pnpm --filter @dev-blog/portfolio-lock dev`(`localhost:3201/portfolio/_lock/`)로 봅니다. 이 서버에는 비밀번호를 확인하는 라우트가 없어 비밀번호를 넣으면 늘 확인하지 못했다는 문구가 뜹니다.

검색 엔진 소유 확인 변수 `NEXT_PUBLIC_NAVER_SITE_VERIFICATION`은 배포 환경에서만 뜻이 있어 로컬에는 넣지 않아도 됩니다. 구글은 DNS TXT 레코드로 확인돼 있어 변수가 필요 없습니다. 전체 변수 목록은 `apps/blog/.env.example`에 있습니다.
