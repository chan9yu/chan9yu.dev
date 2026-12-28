---
description: 포트폴리오와 잠금 앱에서 파일을 둘 곳과 import 방향, 두 앱이 공유할 항목을 정한다.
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
plugins/       vite.config.ts가 쓰는 빌드 플러그인. 문서의 <Section>을 읽는 remark 플러그인과 빌드 때 내용을 검증하는 플러그인
src/app/       앱을 조립한다. 화면 형식을 고르고 셸에 앱 목록을 넘기고 창마다 기능을 합친다
src/features/  셸(desktop, mobile)과 앱(readme, work, about, side-projects, posts, terminal, search)
src/shared/    여러 기능이 함께 쓰는 코드. components, constants, hooks, lib, types, assets
```

`src/app/` 바로 아래에는 `main.tsx`만 두고 나머지는 역할별로 나눈다.

```
main.tsx       CSS를 읽고 라우터를 그린다
config/        어떤 앱을 어디에 띄울지. portfolio-apps.ts는 앱마다 주소와 제목, 창 크기, 내용 컴포넌트를 등록하고 layouts.tsx는 메뉴 막대와 독, 홈 화면 배치와 위젯을 정한다
routes/        주소와 그 주소가 그리는 컴포넌트. router.tsx(라우트 표), 루트 portfolio-root.tsx, 여러 기능을 조합하는 창의 내용
validation/    빌드할 때 프로젝트와 사이드 프로젝트의 본문을 렌더링해 검증한다
loading/       처음 열 때 불러오는 페이지(lazy-page.tsx)와 그동안의 로딩, 오류 화면
styles/        CSS. index.css가 Tailwind와 ui를 읽고 나머지를 차례로 읽는다
constants/     여러 기능의 내용을 모아 만든 목록. 검색 항목과 터미널의 문서 목록
```

## import 방향

| 폴더              | import해도 되는 곳   |
| ----------------- | -------------------- |
| `shared`          | 없음                 |
| `features/<이름>` | 같은 기능, `shared`  |
| `app`             | `features`, `shared` |

표에서 허용한 구현 파일만 직접 가져온다. 배럴은 쓰지 않는다. 한 페이지로 끝나는 창은 `app/config/portfolio-apps.ts`에 등록한다. 기능을 조합하거나 주소에 맞는 본문을 찾는 창은 `app/routes/`에 둔다. README 창은 `readme`의 소개와 `work`의 프로젝트 목록, `side-projects`의 링크를 합친다. 검색 창은 각 기능에서 목록을 모아 `search`에 넘긴다.

셸은 주소에 맞춰 창을 연다. 터미널의 `open`도 주소만 바꾼다.

첫 화면에 쓰는 README와 열자마자 입력을 받아야 하는 검색, 터미널은 처음부터 불러온다. 나머지 페이지는 `app/loading/lazy-page.tsx`로 처음 열 때 불러온다. 한 창의 로딩이나 실패가 다른 창을 막지 않게 한다.

## 잠금 화면

잠금을 풀기 전에 화면을 요청하면 블로그가 `apps/portfolio-lock/index.html`을 빌드한 결과를 401로 보낸다. `/portfolio/_lock/` 아래 파일은 쿠키 없이도 받을 수 있다.

잠금 앱의 `src/`는 종류별 폴더로 나눈다.

```
main.tsx       입구. 주소에서 ?password=를 한 번 읽고 지운다. 값이 있으면 확인을 요청한 뒤 App을 그린다
app.tsx        화면을 조립한다. 잠금이 풀리면 화면을 흐리게 한 뒤 새로 읽는다
components/    화면 조각. 메뉴 막대와 상태 막대, 시계, 홈 막대, 입력 폼과 안내 문구, 화면 모드 버튼
hooks/         use-clock.ts가 시계를 갱신하고 use-unlock-form.ts가 비밀번호 입력과 제출 상태를 관리한다
constants/     잠금 안내 문구
utils/         React와 무관한 함수. 잠금 요청(unlock.ts), 오류 상태 구분(unlock-form.ts), 날짜 표기(time.ts), 입력 칸 흔들기(shake.ts)
styles/        CSS. index.css가 Tailwind와 ui를 읽고 나머지를 차례로 읽는다
               theme.css(바탕화면 색 토큰), variants.css(데스크톱 판정 변형), base.css(body), utilities.css(@utility)
assets/        import하는 그림
```

- 잠금 앱이 가져온 코드는 모두 공개된다. 잠금 앱은 포트폴리오 패키지에 의존하지 않는다. 상대 경로로 `apps/portfolio`나 `contents/`의 파일을 가져오지 않는다. 이 import를 막는 검사는 없다. 포트폴리오의 코드가 필요하면 잠금 앱에 따로 두거나 `@chan9yu/ui`로 옮긴다
- 두 앱의 공통 설정과 그림을 바꿀 때는 양쪽을 함께 고친다. `vite.config.ts`에서 화면 모드 스크립트를 넣는 플러그인, 시계 형식, 데스크톱 판정 미디어 쿼리, 바탕화면 색 토큰(`--color-desktop-*`, 잠금 앱은 `styles/theme.css`), 배경 격자(잠금 앱은 `assets/wallpaper-cell.svg`), 블로그 파비콘 그림을 확인한다
- 화면 모드는 `@chan9yu/ui`의 `useColorScheme`을 쓴다. 첫 화면 스크립트는 `index.html`에 적지 않고 `vite.config.ts`가 `@chan9yu/ui/color-scheme`에서 가져와 넣는다
- `@chan9yu/ui`의 `Input`을 쓴다. `useUnlockForm`이 `isInvalid`를 정한다. 차단 상태의 제출 버튼은 `classNames.submit`, 링크를 거부했을 때의 테두리는 `classNames.outline`으로 바꾼다
- `utils/unlock.ts`는 현재 경로에 `{password}`를 JSON으로 POST하고 성공(200), 비밀번호 오류(401), 차단(429)을 구분한다. 그 밖의 응답은 상태 코드만, 네트워크 오류는 실패 사실만 `console.warn`으로 남긴다
- `public/`을 두지 않는다. 파일은 import해 해시가 붙은 이름으로 내보낸다. 탭 아이콘은 두지 않고 블로그의 `/favicon.ico`를 쓴다

## 내용

경력, 학력, 수치, 제품과 프로젝트 설명은 비공개 서브모듈의 `contents/portfolio/`에 MDX로 쓴다. 공개 저장소에는 메뉴와 버튼 이름 같은 화면 문구만 둔다. 필드와 구조는 `contents/README.md`를 따른다.

기능별 `content/`에서 `import.meta.glob`으로 문서를 읽는다. `shared/lib/content.ts`는 `@chan9yu/mdx`의 `parseFrontmatter`와 `zod/mini`로 검증한다. 공용 프로필은 `shared/lib/profile.ts`에서 한 번만 읽는다. 빌드가 `features/*/content/*.ts`를 실행할 때 프로필도 검증하며 오류가 있으면 빌드를 멈춘다.

`shared/lib/document-media.ts`는 문서 폴더의 `images/`와 `videos/`를 읽고 문서 기준 상대 경로를 파일 주소로 바꾼다. 빌드할 때 `plugins/verify-content.ts`가 `src/app/validation/verify-documents.tsx`를 실행해 본문을 렌더링한다. 본문이 가리키는 그림이나 영상이 없으면 빌드를 멈춘다.

`vite.config.ts`는 `@chan9yu/mdx/plugins`의 remark 플러그인으로 블로그와 같은 GFM과 줄바꿈 규칙을 적용한다. 프로젝트 문서의 `<Section>` 검사처럼 포트폴리오 전용 규칙은 이 앱의 `plugins/`에 둔다. `vite.config.ts`에서 가져올 때는 경로에 `.js` 확장자를 붙인다.

## 기능별 폴더

`components`, `constants`, `hooks`, `services`, `types`, `utils`, MDX를 읽는 `content` 가운데 쓰는 폴더만 만든다. 빈 폴더를 미리 만들지 않는다.

컴포넌트 파일에는 props 타입과 export 함수 컴포넌트 하나만 둔다. 그 파일에서만 쓰는 상수는 `constants`, 보조 함수는 `utils`, 다른 타입은 `types`로 옮긴다. 클래스 선택은 [Tailwind 규칙](tailwind.md#클래스를-쓰는-곳)을 따른다. 유틸 파일 하나만 쓰는 상수는 그 유틸 파일에 둔다.

`services`에는 한 기능의 상태와 타이머, 입력 처리를 클래스로 묶어 둔다. 컴포넌트가 구독해 다시 그릴 상태를 가진 클래스는 `SnapshotService`를 상속하고, 컴포넌트는 `useSyncExternalStore`로 구독해 화면만 그린다. React가 `this` 없이 호출하므로 `subscribe`와 `getSnapshot`은 화살표 함수 속성으로 둔다. 컴포넌트가 직접 쓰는 클래스 이름은 `Service`로 끝낸다. `WallpaperService`처럼 구독할 상태가 없으면 상속하지 않는다. `JumpCanvas`처럼 서비스 안에서만 쓰는 클래스에는 `Service`를 붙이지 않는다. `LauncherLinks`처럼 상태와 타이머 없이 계산만 묶은 클래스는 `utils`에 둔다.

터미널에서 `hooks/use-terminal-prompt.ts`는 명령 입력을, `TerminalService`는 명령 실행과 출력 목록을 맡는다. 명령은 `services/terminal-commands.ts`의 목록에 이름과 설명, 실행 함수를 한 항목으로 적으면 도움말과 바로 실행 버튼에도 함께 나온다. 게임은 `GameService`를 상속하고 게임 명령이 그 서비스를 만들어 출력에 담는다. 주소 이동과 창 닫기처럼 React 훅에서만 얻는 동작은 서비스가 무엇을 할지 돌려주고 컴포넌트가 실행한다.
