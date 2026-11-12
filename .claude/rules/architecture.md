---
description: 블로그 앱의 폴더와 FSD 레이어, 라우트 파일, 슬라이스 경계. 새 파일을 어디에 둘지 정할 때
paths:
  - "apps/blog/app/**"
  - "apps/blog/pages/**"
  - "apps/blog/src/**"
---

# 블로그 앱 구조

경로는 `apps/blog/` 기준이다.

```
app/             Next.js App Router. 라우트 파일은 src의 구현을 재노출만 한다
pages/           README 하나만 둔다. 라우팅하지 않는다
src/app/         providers, styles, api-routes 구현, 루트 UI
src/pages/       home, posts, post, tags, tag, series, series-detail, about
src/widgets/     header, footer, mobile-menu, post-list, toc, mdx-content
src/features/    search, views, comments, theme, lightbox
src/entities/    post, tag, series
src/shared/      assets, config, lib, seo, test, ui
```

## 라우트 파일

`app/`의 라우트 파일은 `src/`의 구현을 재노출만 한다. 예외는 route segment config(`dynamicParams` 등)다. 재노출하면 빌드가 거부해서 라우트 파일에 직접 적는다.

`pages/`는 지우지 않는다. 없으면 Next.js가 `src/pages`를 Pages Router로 잡아 빌드가 E801로 멈춘다. 여기에 라우트 파일을 만들지도 않는다. 이 폴더가 있어서 `usePathname`의 반환 타입이 `string | null`이므로 `null`을 활성 상태 아님으로 다룬다.

## 레이어

`src/`는 FSD 레이어 여섯이다. 위에서부터 `app`, `pages`, `widgets`, `features`, `entities`, `shared` 순이고 위 레이어가 아래 레이어만 참조한다. 레이어 이름에 밑줄을 붙이지 않는다. 이름이 겹치는 문제는 루트의 `app/`과 `pages/`가 푼다.

어디에 둘지는 누가 그 개념을 아는지로 정한다. 포스트라는 개념을 아는 것은 entities, 사용자가 하는 동작은 features, 여러 조각을 묶은 화면 한 덩어리는 widgets, 라우트 하나에 대응하는 것은 `src/pages` 슬라이스, 도메인을 모르는 것은 shared다. 애매하면 아래 레이어에 두고 참조하는 곳이 늘면 그때 올린다.

## 슬라이스

- 슬라이스 밖에서는 public API(`index.ts`)로만 가져온다. `index.ts`에는 재노출만 둔다
- 서버 전용 수출(`node:fs`를 쓰는 것)은 `index.server.ts`에 둔다. `index.ts`에 섞으면 클라이언트 번들로 번져 빌드가 깨진다
- 같은 레이어의 다른 슬라이스를 가져다 쓰지 않는다. entities끼리는 import 대신 구조적 타입으로 잇는다. `@x` 표기를 쓰지 않는다
- 세그먼트는 `ui`, `model`, `api`, `lib` 넷이다

경계는 도구 둘이 막는다. ESLint의 `no-restricted-imports`가 위 레이어 참조와 깊은 import를 에디터에서 잡고, `pnpm lint:arch`(Steiger)가 같은 레이어 슬라이스끼리의 참조까지 잡는다. glob 패턴만으로는 자기 슬라이스를 가르지 못해 슬라이스끼리의 참조는 ESLint를 통과한다.

## 콘텐츠

글은 저장소 루트의 `contents/`에 있고 빌드할 때만 읽는다. 경로는 `process.cwd()`에서 `../../contents`다. 런타임에 `contents/`를 읽는 코드를 새로 넣지 않는다.
