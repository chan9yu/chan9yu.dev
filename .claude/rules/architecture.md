---
description: 블로그의 라우트와 기능별 폴더, 공용 코드의 역할과 import 규칙
paths:
  - "apps/blog/src/**"
  - "apps/blog/eslint.config.mts"
---

# 블로그 앱 구조

경로는 `apps/blog/` 기준이다. `@/`는 `src/`를 가리킨다.

## 라우트

`src/app/`이 Next.js App Router 폴더다. 루트에 `app/`을 만들지 않는다. 루트에 `app/`이 있으면 Next.js가 `src/app`을 읽지 않는다.

| 파일                                                          | 역할                                                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `layout.tsx`, `page.tsx`, `not-found.tsx`, `global-error.tsx` | 루트 레이아웃과 페이지, 오류 화면이다. 페이지에서 여러 기능을 조합하고 메타데이터를 정한다 |
| `route.ts`, `route.tsx`                                       | 조회수 API와 RSS, OG 이미지, 배지, 포트폴리오의 응답을 만든다                              |
| `sitemap.ts`, `robots.ts`, `manifest.ts`                      | Next.js 메타데이터 파일이다                                                                |
| `providers.tsx`                                               | 앱 전체에 적용할 프로바이더다                                                              |

라우트 파일은 Next.js가 읽는 이름(`default`, `metadata`, `generateMetadata`, `generateStaticParams`, `GET`, `POST`, 라우트 설정)만 내보낸다. 한 라우트에서만 쓰는 조각은 그 라우트 폴더에 함께 둔다. `about/about-profile.tsx`와 `badge/recent/badge-indices.ts`가 그렇다. 입력만으로 계산하는 코드는 `src/shared`에 둔다. RSS XML과 sitemap 항목은 `src/shared/seo`가 만들고 라우트는 글 목록을 읽어 넘긴다. 포트폴리오 파일의 응답과 캐시 헤더는 `src/features/portfolio/server/`가 만든다. `src/app/`에는 테스트 파일을 두지 않는다.

Next.js는 `dynamicParams`와 `revalidate`, `dynamic` 같은 라우트 설정을 정적으로 읽는다. 설정값은 라우트 파일에 직접 선언한다. 페이지를 추가하거나 옮길 때는 `.agents/rules/seo.md`에 따라 메타데이터도 확인한다.

## 기능과 공용 코드

파일 이름은 `post-card.tsx`처럼 소문자와 하이픈으로 쓰고 컴포넌트 이름은 `PostCard`처럼 쓴다. `src/app/`의 라우트 파일 이름은 Next.js 규약을 따른다.

한 기능에서만 쓰는 코드는 `src/features/<기능 이름>/`에 둔다. 컴포넌트는 `components/`, 훅은 `hooks/`, 서버에서만 실행하는 코드는 `server/`, 순수 함수는 `utils/`, 타입은 `types/`, React 컨텍스트는 `context/`, 브라우저에서 블로그 API를 부르는 코드는 `api/`에 둔다. 필요한 폴더만 만든다.

여러 기능이 함께 쓰는 컴포넌트와 훅, 타입, 설정, 함수는 `src/shared/`에 둔다. 전역 스타일과 토큰은 `src/shared/styles/`에 있다. 서로 다른 기능의 결과를 합치는 일은 `src/app/`에서 맡는다. 예를 들어 `src/app/posts/[slug]/page.tsx`는 `posts`에서 글을 읽고 `reading`의 본문에 `comments`의 댓글과 `views`의 조회수를 함께 표시한다.

## import 규칙

| 가져오는 곳                 | 가져올 수 있는 앱 내부 코드               |
| --------------------------- | ----------------------------------------- |
| `src/app/`                  | `src/app/` 내부 구현과 각 기능, 공용 코드 |
| `src/features/<기능 이름>/` | 같은 기능과 공용 코드                     |
| `src/shared/`               | 공용 코드                                 |

다른 기능을 직접 import하지 않는다. ESLint의 `import/no-restricted-paths`가 `@/` 경로와 상대 경로를 모두 검사한다. 저장소 루트에서 `pnpm lint`로 확인한다.

배럴 파일을 만들지 않는다. `import { getPostDetail } from "@/features/posts/server/get-post-detail"`처럼 구현 파일에서 직접 가져온다. 클라이언트 코드에서 `node:fs` 같은 서버 전용 모듈을 가져오지 않는다.

## 콘텐츠

블로그의 `process.cwd()`를 기준으로 글 저장소는 `../../contents`에 있다. 개발 서버에서는 변경된 글을 바로 읽는다. 프로덕션에서는 빌드할 때만 읽고 `next.config.ts`가 공개 글 요약과 외부 글 목록을 서버 코드에 넣는다. 홈을 재생성할 때도 `getPublicPosts()`와 `getListedPosts()`로 이 목록을 읽는다.
