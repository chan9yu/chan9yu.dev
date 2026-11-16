---
description: 포트폴리오 앱의 폴더와 import 방향, 잠금 화면을 lock.html 한 파일로 쓰는 법. 새 파일을 어디에 둘지 정할 때
paths:
  - "apps/portfolio/src/**"
  - "apps/portfolio/*.html"
---

# 포트폴리오 앱 구조

경로는 `apps/portfolio/` 기준이다. Bulletproof React의 feature 기반 구조를 따르고 입구가 둘이다.

```
index.html     앱 입구. src/app/main.tsx를 읽는다
lock.html      잠금 화면. 화면과 동작을 이 파일 하나에 쓴다
src/app/       앱을 조립한다. 화면 형식을 고르고 셸에 앱 목록을 넘기고 창마다 feature를 합친다
src/features/  셸(desktop, mobile)과 앱(readme, work, about, side-projects, posts, terminal, search)
src/shared/    feature 둘 이상이 쓰는 코드. components, hooks, lib, config, types, assets
```

## import 방향

| 폴더              | import해도 되는 곳     |
| ----------------- | ---------------------- |
| `shared`          | 없음                   |
| `features/<이름>` | 자기 feature, `shared` |
| `app`             | `features`, `shared`   |

feature끼리 import하지 않는다. 여러 feature가 필요한 창은 `app/routes`에서 합친다. README 창은 `readme`의 소개와 `work`의 제품별 프로젝트 목록을 합치고, 검색은 `app`이 feature마다 목록을 모아 `search`에 넘긴다.

셸(`desktop`, `mobile`)은 앱 내용을 모른다. `app`이 넘긴 앱 목록(이름, 아이콘, 주소, 내용 컴포넌트)만 그린다. 앱을 여는 일은 주소를 바꾸는 일이고 셸이 주소를 보고 창을 연다. 터미널의 `open`도 주소만 바꾼다.

## 잠금 화면

`lock.html`은 앱과 따로 빌드하고, 블로그가 쿠키 없이 누구에게나 내준다.

- React 없이 `lock.html` 한 파일로 만든다. 스크립트는 HTML 안에 JS로 쓴다. Vite가 HTML 안의 스크립트를 `.js`로 다뤄 TypeScript를 쓸 수 없고 타입 검사와 lint도 거치지 않는다. 한 번 만들면 거의 고치지 않는 화면이라 이렇게 둔다
- 스크립트에서 아무것도 import하지 않는다. import한 코드는 잠금 화면 빌드에 들어가 쿠키 없이 내려간다
- `@dev-blog/ui`의 Input은 React 컴포넌트라 잠금 화면에서 쓰지 못한다. 그 클래스를 `lock.html`에 옮겨 적고, Input을 바꾸면 잠금 화면도 함께 고친다
- `public/`을 두지 않는다. 파일은 import해 해시가 붙은 이름으로 내보낸다. 탭 아이콘은 두지 않고 블로그의 `/favicon.ico`를 쓴다

## feature 안

`components`, `hooks`, `stores`, `types`, `utils`, MDX를 읽는 `content` 가운데 쓰는 폴더만 만든다. 빈 폴더를 미리 만들지 않는다.

## index.ts

배럴 `index.ts`를 두지 않고 파일을 직접 import한다. Bulletproof React 문서가 Vite의 tree shaking 문제로 권하는 방식이다. 블로그(FSD)는 슬라이스마다 `index.ts`를 공개 API로 두니 앱마다 다르다.
