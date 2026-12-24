---
description: 블로그 라우트와 기능별 폴더, 공용 코드의 역할과 import 방향을 정한다.
paths:
  - "apps/blog/src/**"
  - "apps/blog/eslint.config.mts"
---

# 블로그 앱 구조

경로는 `apps/blog/` 기준이다. `@/`는 `src/`를 가리킨다.

## 라우트

Next.js가 `src/app/`을 읽도록 앱 루트에 `app/`을 만들지 않는다. 글과 태그, 시리즈 상세 페이지는 `PageProps`, 루트 레이아웃은 `LayoutProps`를 쓴다.

| 파일                                                                       | 역할                                                                                       |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `layout.tsx`, `page.tsx`, `not-found.tsx`, `error.tsx`, `global-error.tsx` | 루트 레이아웃과 페이지, 오류 화면이다. 페이지에서 여러 기능을 조합하고 메타데이터를 정한다 |
| `route.ts`, `route.tsx`                                                    | 조회수 API와 RSS, OG 이미지, 배지, 포트폴리오의 응답을 만든다                              |
| `sitemap.ts`, `robots.ts`, `manifest.ts`                                   | Next.js 메타데이터 파일이다                                                                |

`src/app/`에는 Next.js가 읽는 파일만 둔다. 라우트가 내보내는 이름도 `default`, `metadata`, `generateMetadata`, `generateStaticParams`, `viewport`, HTTP 메서드와 라우트 설정으로 한정한다. `dynamicParams` 같은 설정은 파일에 직접 선언한다. 라우트를 추가하거나 옮길 때는 `seo.md`에 따라 개발 서버나 빌드 결과에서 메타데이터를 확인한다.

한 라우트만 쓰는 구현도 `features/`에 둔다. 예를 들어 About 본문은 `features/about/components/about-profile.tsx`, 배지 글 번호는 `features/posts/server/badge-indices.ts`에 둔다. 포트폴리오 응답과 캐시는 `features/portfolio/server/`에서 처리한다. RSS와 sitemap처럼 입력만으로 결과를 만드는 공용 함수는 `shared/seo/`에 두고 라우트에서 글 목록을 넘긴다. `app/`에는 테스트를 두지 않는다.

## 기능과 공용 코드

[이름과 props](../../CONTRIBUTING.md#이름과-props)에 따라 파일 이름을 짓고 필요한 폴더만 만든다.

- `src/features/<기능>/`에는 한 기능에서만 쓰는 코드를 둔다. 화면은 `components/`, 훅은 `hooks/`, 서버 전용 코드는 `server/`, 순수 함수는 `utils/`, 타입은 `types/`, 상수는 `constants/`, React 컨텍스트는 `context/`, 브라우저의 블로그 API 호출은 `api/`로 나눈다
- 컴포넌트 파일에는 props 타입과 export 함수 컴포넌트 하나만 둔다. 그 파일에서만 쓰는 상수와 보조 함수, 다른 타입도 `constants/`, `utils/`, `types/`로 옮긴다. 클래스 선택은 [Tailwind 규칙](tailwind.md#클래스를-쓰는-곳)을 따른다. 유틸 파일 하나만 쓰는 상수는 그 유틸 파일에 둔다
- `features/layout/components/`에 헤더와 푸터, 모바일 메뉴, 탐색 링크와 이동 안내, 화면 모드 버튼을 둔다. 포스트의 절 제목과 보기 전환, 태그 필터 항목은 `features/posts/components/`에 둔다
- `src/shared/`에는 여러 기능이 쓰는 코드를 둔다. 예를 들어 여러 화면이 쓰는 태그 칩은 `components/tag-chip.tsx`, 날짜 표기는 `lib/format/format-date.ts`에 둔다. 전역 스타일은 `styles/`에 둔다
- 여러 기능을 조합할 때는 `src/app/`에서 가져온다. 글 상세 페이지가 본문과 댓글, 조회수를 함께 표시하는 방식이다

## import 규칙

| 가져오는 곳                 | 가져올 수 있는 앱 내부 코드               |
| --------------------------- | ----------------------------------------- |
| `src/app/`                  | `src/app/` 내부 구현과 각 기능, 공용 코드 |
| `src/features/<기능 이름>/` | 같은 기능과 공용 코드                     |
| `src/shared/`               | 공용 코드                                 |

다른 기능을 직접 import하지 않는다. 루트에서 `pnpm lint`를 돌리면 ESLint의 `import/no-restricted-paths`가 `@/` 경로와 상대 경로를 모두 검사한다.

배럴 파일을 만들지 않는다. `import { getPostDetail } from "@/features/posts/server/get-post-detail"`처럼 구현 파일에서 직접 가져온다. 클라이언트 코드에서 `node:fs` 같은 서버 전용 모듈을 가져오지 않는다.

## 콘텐츠

블로그는 `process.cwd()`를 기준으로 `../../contents/blog`에서 글과 시리즈, 소개, 외부 글 목록을 읽는다. 개발 서버에서는 변경된 글을 바로 읽는다. 프로덕션에서는 빌드할 때만 읽고 `next.config.ts`가 공개 글 요약과 외부 글 목록을 서버 코드에 넣는다. 홈을 재생성할 때도 `getPublicPosts()`와 `getListedPosts()`로 이 목록을 읽는다.
