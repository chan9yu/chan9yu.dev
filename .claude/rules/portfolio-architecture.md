---
description: 포트폴리오 앱의 폴더와 import 방향, 잠금 화면 앱과 나누는 것. 새 파일을 어디에 둘지 정할 때
paths:
  - "apps/portfolio/src/**"
  - "apps/portfolio/*.html"
  - "apps/portfolio-lock/src/**"
  - "apps/portfolio-lock/*.html"
  - "apps/portfolio-lock/package.json"
  - "apps/portfolio-lock/vite.config.ts"
---

# 포트폴리오 앱 구조

경로는 `apps/portfolio/` 기준이다. Bulletproof React의 기능별 구조와 [이름과 props](../../CONTRIBUTING.md#이름과-props)를 따른다.

```
index.html     앱 입구. src/app/main.tsx를 읽는다
src/app/       앱을 조립한다. 화면 형식을 고르고 셸에 앱 목록을 넘기고 창마다 기능을 합친다
src/features/  셸(desktop, mobile)과 앱(readme, work, about, side-projects, posts, terminal, search)
src/shared/    여러 기능이 함께 쓰는 코드. components, hooks, lib, types, assets
```

`src/app`은 역할마다 폴더 하나다. 진입 파일 `main.tsx`만 바로 아래에 두고 나머지는 폴더에 넣는다.

```
main.tsx       CSS를 읽고 라우터를 그린다
config/        어떤 앱을 어디에 띄울지. portfolio-apps.ts는 앱마다 주소와 제목, 창 크기, 내용 컴포넌트를 등록하고 layouts.ts는 메뉴 막대와 독, 홈 화면 배치를 정한다
routes/        주소와 그 주소가 그리는 컴포넌트. router.tsx(라우트 표), 루트 portfolio-root.tsx, 여러 기능을 조합하는 창의 내용
loading/       처음 열 때 불러오는 페이지(lazy-page.tsx)와 그동안의 로딩, 오류 화면
styles/        CSS. index.css가 Tailwind와 ui를 읽고 나머지를 차례로 읽는다
```

## import 방향

| 폴더              | import해도 되는 곳   |
| ----------------- | -------------------- |
| `shared`          | 없음                 |
| `features/<이름>` | 같은 기능, `shared`  |
| `app`             | `features`, `shared` |

다른 기능을 직접 import하지 않는다. 배럴을 거치지 않고 구현 파일에서 가져온다. 한 페이지로 끝나는 창은 `app/config/portfolio-apps.ts`에 등록한다. 기능을 조합하거나 주소에 맞는 본문을 찾는 창은 `app/routes/`에 둔다. README 창은 `readme`의 소개와 `work`의 프로젝트 목록을 합친다. 검색 창은 각 기능에서 목록을 모아 `search`에 넘긴다.

셸은 주소를 보고 창을 연다. 앱 내용과 배치는 `app/config/`에서 정한다. 터미널의 `open`도 주소만 바꾼다.

첫 화면에 쓰는 README와 열자마자 입력을 받아야 하는 검색, 터미널은 처음부터 불러온다. 나머지 페이지는 `app/loading/lazy-page.tsx`로 처음 열 때 불러온다. 한 창의 로딩이나 실패가 다른 창을 막지 않게 한다.

## 잠금 화면

잠금 화면은 `apps/portfolio` 밖의 별도 앱 `apps/portfolio-lock`이다. 블로그 라우트는 잠금을 풀지 않은 요청이 화면 주소로 오면 이 앱의 `index.html`을 401로 내준다. 이 앱의 파일은 `/portfolio/_lock/` 아래에서 쿠키 없이 나간다.

잠금 앱의 `src/`는 종류별 폴더로 나눈다.

```
main.tsx       입구. 링크의 비밀번호를 그리기 전에 읽어 확인을 보내고 App을 그린다
app.tsx        화면을 조립한다. 잠금이 풀리면 화면을 흐리게 한 뒤 새로 읽는다
components/    화면 조각. 메뉴 막대와 상태 막대, 시계, 홈 막대, 입력 폼과 안내 문구, 화면 모드 버튼
hooks/         훅
utils/         React와 상관없는 함수. 블로그 라우트와 주고받는 unlock.ts, 날짜를 글자로 바꾸는 time.ts, 틀렸을 때 입력 칸을 흔드는 shake.ts
styles/        CSS. index.css가 Tailwind와 ui를 읽고 나머지를 차례로 읽는다
               theme.css(바탕화면 색 토큰), variants.css(커스텀 변형), base.css(body), utilities.css(@utility)
assets/        import하는 그림
```

- 잠금 앱에서 import한 코드는 모두 쿠키 없이 내려간다. 포트폴리오 패키지에 의존하지 않아 패키지 이름으로는 포트폴리오 코드를 import하지 못한다. 상대 경로로 `apps/portfolio`나 `contents/`의 파일을 import하지 않는다. 이 import를 막는 검사는 없다. 포트폴리오의 코드가 필요하면 잠금 앱에 따로 두거나 `@dev-blog/ui`로 옮긴다
- 두 앱의 공통 설정과 그림을 바꿀 때는 양쪽을 함께 고친다. `vite.config.ts`에서 화면 모드 스크립트를 넣는 플러그인, 시계 형식, 데스크톱 판정 미디어 쿼리, 바탕화면 색 토큰(`--color-desktop-*`, 잠금 앱은 `styles/theme.css`), 배경 격자(잠금 앱은 `assets/wallpaper-cell.svg`), 블로그 파비콘 그림을 확인한다
- 화면 모드는 `@dev-blog/ui`의 `useColorScheme`을 쓴다. 첫 화면 스크립트는 `index.html`에 적지 않고 `vite.config.ts`가 `@dev-blog/ui/color-scheme`에서 가져와 넣는다
- 입력 칸은 `@dev-blog/ui`의 Input을 쓴다. 차단 상태의 제출 버튼과 링크가 맞지 않은 상태의 테두리는 잠금 앱 `styles/variants.css`의 변형(`input-submit`, `input-invalid-outline`)이 Input 안의 `button[type="submit"]`과 입력 뒤의 `span`을 골라 덮는다. Input의 구조를 바꾸면 잠금 화면의 두 상태를 확인한다
- 잠금 앱은 현재 주소에 `{password}`를 JSON으로 POST하고 200, 401, 429 응답을 구분한다. `main.tsx`는 화면을 그리기 전에 주소에서 `?password=`를 한 번 읽고 지운다
- `public/`을 두지 않는다. 파일은 import해 해시가 붙은 이름으로 내보낸다. 탭 아이콘은 두지 않고 블로그의 `/favicon.ico`를 쓴다

## 내용

경력, 학력, 수치, 제품과 프로젝트 설명은 비공개 서브모듈의 `contents/portfolio/`에 MDX로 쓴다. 공개 저장소에는 메뉴와 버튼 이름 같은 화면 문구만 둔다. 필드와 구조는 `contents/README.md`를 따른다.

기능별 `content/`에서 `import.meta.glob`으로 문서를 읽는다. `shared/lib/content.ts`는 `@dev-blog/mdx`의 `parseFrontmatter`와 `zod/mini`로 검증한다. 공용 프로필은 `shared/lib/profile.ts`에서 한 번만 읽는다. 빌드가 `features/*/content/*.ts`를 실행할 때 프로필도 검증하며 오류가 있으면 빌드를 멈춘다.

`vite.config.ts`는 `@dev-blog/mdx/plugins`의 remark 플러그인으로 블로그와 같은 GFM과 줄바꿈 규칙을 적용한다. 프로젝트 문서의 `<Section>` 검사처럼 포트폴리오 전용 규칙은 이 앱에 둔다.

## 기능별 폴더

`components`, `hooks`, `stores`, `types`, `utils`, MDX를 읽는 `content` 가운데 쓰는 폴더만 만든다. 빈 폴더를 미리 만들지 않는다.
