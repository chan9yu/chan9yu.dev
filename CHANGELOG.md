# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.4.1] - 2026-12-26

새 디자인으로 다시 만들면서 빠진 hover 움직임을 되살리고 포트폴리오와 Storybook으로 가는 버튼을 더했다. 일부는 2026-12-24에 버전을 올리지 않고 먼저 배포했다.

### Added

- 홈 인사말과 About 프로필에 Portfolio 버튼을 두었다. 새 창에서 `/portfolio`를 열고 잠금 화면이 비밀번호를 묻는다. 전에는 블로그 화면에 링크가 없어 주소를 아는 사람만 들어갈 수 있었다.
- About 프로필과 소개 본문에 [Storybook](https://chan9yu.github.io/chan9yu.dev/) 링크를 두었다.

### Changed

- 홈의 저자 소개는 화면 폭 768px부터, 블로그 소개는 보이는 모든 폭에서 문장마다 줄을 바꾼다. 전에는 문장 가운데에서 줄이 넘어갔다.
- Vercel의 빌드와 함수가 Node.js 26에서 돈다. 저장소는 1.4.0부터 26을 썼는데 Vercel 프로젝트 설정이 22로 남아 있었다.

### Fixed

- 1.4.0에서 빠진 hover 움직임을 되살렸다. 모션 줄이기를 켠 기기에서는 크기와 위치가 바뀌지 않는다.
  - 소셜 버튼이 커지면서 위로 떠오르고 아이콘이 기운다.
  - 인기 글과 인기 시리즈의 왼쪽에 화살표가 나타나고 글자가 오른쪽으로 움직인다.
  - 포스트 카드와 포스트 행, 시리즈 상세 항목의 썸네일이 커지고 제목이 강조색으로 바뀐다. 이전 글과 다음 글, 시리즈 이동 카드도 제목이 강조색으로 바뀐다.
  - 태그 카드의 태그 이름이 강조색으로 바뀌고 화살표가 움직인다. 홈의 "전체 포스트 보기"에도 움직이는 화살표가 있다.
- 버튼을 누르는 동안 살짝 줄어든다. 공용 `Button`을 고쳐서 포트폴리오의 버튼도 같다.
- 헤더 아래 구분선이 페이지 맨 위에서는 보이지 않고 스크롤하면 나타난다.

## [1.4.0] - 2026-12-24

1.3.1 뒤로 버전을 올리지 않고 배포한 변경과 2026-12-24에 병합한 Turborepo 전환을 함께 기록한다. 저장소를 pnpm 워크스페이스로 바꿔 포트폴리오와 공용 패키지 둘을 더했고 블로그 화면을 새 디자인으로 다시 구현했다.

### Added

- `/portfolio`에서 포트폴리오를 보여 준다. 블로그 화면에는 링크가 없고 주소를 아는 사람이 잠금 화면에 비밀번호를 넣어 들어온다. 포트폴리오(`apps/portfolio`)와 잠금 화면(`apps/portfolio-lock`)은 Vite와 React로 따로 빌드하고 블로그의 Route Handler 하나가 쿠키를 확인해 둘 중 하나를 내준다. 잠금을 풀기 전에는 포트폴리오 파일을 보내지 않으려고 두 앱을 나눴다.
- 포트폴리오 비밀번호는 환경 변수 `PORTFOLIO_PASSWORD`로 정한다. 비밀번호가 맞으면 서버가 `HttpOnly` 세션 쿠키를 설정한다. 같은 IP에서 다섯 번 틀리면 10분 동안 맞는 비밀번호도 429로 막는다. `?password=`가 붙은 링크로 들어오면 잠금 화면이 주소에서 비밀번호를 지운 뒤 서버에 확인한다. 포트폴리오 응답에는 모두 `X-Robots-Tag: noindex, nofollow`를 단다.
- 포트폴리오는 폭이 1024px 이상이고 마우스를 쓰는 화면에서 메뉴 막대와 독, 끌어 옮기는 창으로 된 데스크톱 화면을 그리고 그 밖의 화면에서는 모바일과 태블릿의 홈 화면을 그린다. README와 소개, 회사 프로젝트 문서, 사이드 프로젝트, 블로그 글 목록, 검색을 담았다. 데스크톱의 터미널은 `help`, `ls`, `open` 같은 명령과 `snake`, `jump` 게임, `pixel` 애니메이션을 실행한다. 내용은 코드에 쓰지 않고 `contents/portfolio`의 MDX에서 빌드할 때 읽는다.
- velog에 먼저 올린 글을 외부 글 카드로 보여 준다. `contents/blog/external-posts.json`에 원본 주소를 등록한 글이 글 목록과 홈의 최근 글, 태그, 검색에 블로그 글과 날짜순으로 섞여 나온다. 카드를 누르면 새 창에서 원본이 열리고 읽기 시간 대신 원본 도메인이 보인다. 예전 `/posts/{slug}` 주소와 항해 플러스 시리즈 주소는 원본으로 308 이동시킨다.
- `sync:external` 스크립트가 원본 페이지의 og 메타와 `article:published_time`에서 외부 글의 제목과 설명, 썸네일, 발행 시각을 채운다. 빌드는 원본 사이트에 접속하지 않고 `external-posts.json`만 검증한다. 스키마에 맞지 않거나 slug가 겹치면 빌드가 멈춘다.
- 페이지를 그리다 오류가 나면 헤더와 푸터가 있는 오류 화면을 보여 준다. 다시 시도 버튼과 홈으로 가는 버튼이 있고 오류 코드가 있으면 함께 보여 준다. 전에는 `global-error`가 루트 레이아웃을 대신해 헤더와 푸터, 테마가 없는 화면이 나왔다.
- 모든 응답에 Content-Security-Policy 헤더를 건다. 스크립트와 스타일, iframe은 블로그와 giscus만, 이미지는 블로그와 `data:`, `blob:`만 허용하고 `frame-ancestors`로 다른 사이트가 블로그를 iframe에 넣지 못하게 한다. nonce를 쓰면 모든 페이지를 요청마다 렌더링해야 해서 인라인 스크립트와 스타일은 `unsafe-inline`으로 허용한다.
- 검색 결과에 표시할 사이트 이름 `siteName`(chan9yu 기술블로그)을 따로 두었다. `og:site_name`과 WebSite JSON-LD가 이 값을 내고 짧은 이름 chan9yu는 `alternateName`으로 낸다. 구글은 검색 결과의 사이트 이름을 정할 때 WebSite 구조화 데이터와 `og:site_name`을 읽는다.
- 글 상단 날짜 앞에 "발행일" 라벨을 붙였다. 전에는 달력 아이콘만 있어 검색 엔진이 그 날짜를 발행일로 읽을 텍스트가 없었다.
- 디자인 시스템 패키지 `packages/ui`(`@chan9yu/ui`)를 더했다. 색과 글자, 간격, 그림자, 모션 토큰, Pretendard 글꼴, 컴포넌트 12개(Button, Input, Badge, Tag, Spinner, Skeleton, ProgressBar, IconButton, Dialog, Drawer, Toast, Tooltip), 화면 모드 훅 `useColorScheme`, 복사 상태 훅 `useClipboard`를 블로그와 포트폴리오, 잠금 화면이 함께 쓴다. Storybook에서 컴포넌트와 토큰을 본다.
- `packages/ui`의 Storybook을 [GitHub Pages](https://chan9yu.github.io/chan9yu.dev/)에 배포한다. `packages/ui`를 고친 커밋이 `main`에 들어가면 워크플로가 Storybook을 빌드해 올린다. 글만 발행하는 병합에서는 돌지 않고 Actions 화면에서 직접 실행할 수도 있다.
- MDX 패키지 `packages/mdx`(`@chan9yu/mdx`)를 더했다. 블로그와 포트폴리오가 따로 갖고 있던 frontmatter 검증과 파일 읽기, 목차와 읽기 시간 계산, remark와 rehype 플러그인을 모았다. 브라우저 번들에 `node:fs`와 unified가 들어가지 않도록 진입점을 실행 환경별로 나눴다.
- 공용 ESLint 설정과 TypeScript 설정을 `tools/eslint-config`와 `tools/typescript-config` 패키지에 두었다. Next.js용과 React용, TypeScript 전용 설정을 따로 두고 파일 이름(kebab-case)과 export 방식, 변수와 타입의 이름 형식을 ESLint 규칙으로 검사한다.
- CI가 ESLint와 Prettier, 하네스 대조, Playwright e2e를 돌린다. 전에는 ESLint와 Prettier가 lefthook 커밋 훅에서만 돌아 훅을 건너뛴 커밋은 검사를 받지 않았다. e2e는 CI에서 프로덕션 빌드를 띄워 돌린다.
- 글을 계획하고 쓰고 리뷰해 발행하는 스킬 `dev-blog-article-writing`과 글쓰기 에이전트 여섯을 글 저장소에서 이 저장소의 `.agents/`로 옮겼다.

### Changed

- 블로그 화면을 새 디자인으로 다시 구현했다. 홈과 소개, 404, 글 목록과 글 상세, 본문과 목차, 검색, 시리즈, 태그, 조회수, 댓글 화면을 `packages/ui`의 토큰과 컴포넌트로 다시 그렸다. 홈의 소개 영역과 404에서 회색 바탕 패널과 칸 무늬를 뺐다.
- 파비콘과 앱 아이콘, 로고, 기본 OG 이미지, 썸네일 자리 표시 이미지를 새 브랜드 자산으로 바꿨다.
- OG 이미지(공유 카드)는 디자인 자산 배경 위에 로고 심볼과 제목, 도메인만 그린다. 카카오톡과 링크드인은 이미지 아래에 제목과 도메인을 다시 그리는데 전에는 카드 안에도 같은 표기가 있어 한 화면에 브랜드 표기가 여섯 번 나왔다. 홈은 완성된 기본 이미지를 쓴다.
- 썸네일이 없는 글의 README 배지에 자리 표시 이미지를 넣었다. 전에는 단색 상자였다.
- 홈과 푸터, 사이트 설명, 소개 페이지 설명에 쓰는 블로그 소개 문구를 바꿨다. 사용자 경험과 웹 성능, AI와 함께 개발하는 방식을 다룬다고 적는다. 페이지 제목과 설명을 검색 결과에 맞게 고쳤고 글의 저자를 chan9yu에서 여찬규로 적는다.
- 본문 이미지의 높이를 `min(70vh, 35rem)`으로 제한한다. 세로로 긴 이미지가 화면을 다 채워 글을 이어 읽기 어려웠다.
- 굵은 글씨만 있는 줄이 문단이 되어 아래에 문단 여백이 생긴다. 한글 조사가 붙은 굵은 글씨를 정규식으로 바꾸던 우회 코드를 `remark-cjk-friendly`로 바꿨기 때문이다. 정규식은 JSX 속성 안의 `**`까지 바꿨다.
- 화면 모드 버튼의 이름을 "어두운 화면"으로 고정하고 `aria-pressed`로 켜졌는지 알린다. 누를 때마다 이름이 바뀌면 화면 읽기 프로그램 사용자가 무엇을 누르는지 알기 어렵다. 검색 버튼은 단축키를 `aria-keyshortcuts`로 알린다.
- 모바일 목차에서 제목을 고르면 목차를 닫은 뒤 그 제목으로 초점을 옮기고 Esc로 닫으면 목차 버튼으로 초점을 돌려준다. 글 목록의 보기 전환은 Tab으로 한 번만 멈추고 화살표 키로 옮긴다. 검색 모달은 높이가 낮은 가로 화면에서도 화살표 키로 추천 링크를 순환한다.
- 빌드가 본문 글꼴 파일의 이름에 해시를 붙여 `/_next/static/media`로 내보내고 서버가 `max-age=31536000, immutable`로 응답한다. 전에는 `public/`의 글꼴 파일이 `max-age=0, must-revalidate`로 내려가 브라우저가 방문할 때마다 다시 확인했다.
- 블로그의 화면 모드를 next-themes에서 `packages/ui`의 `useColorScheme`으로 옮겼다. 저장 키가 `theme`으로 같아 방문자가 고른 화면 모드는 유지된다.
- 블로그에만 있던 얇은 스크롤바 스타일을 `packages/ui`로 옮겨 세 앱이 함께 쓴다. 막대 굵기를 10px에서 12px로 키우고 hover 색을 주었다.
- 푸터의 RSS와 GitHub, 메일 링크를 `Link`에서 `a`로 바꿨다. `Link`는 프리페치하면서 `/rss` 핸들러를 실행할 수 있다.
- `next/image`가 받는 원격 이미지를 호스트 전체에서 저자 계정 경로로 좁혔다. 비밀값을 읽는 `redis.ts`와 포트폴리오 `access.ts`에는 `server-only`를 넣었다. 두 파일이 클라이언트 번들에 들어가면 빌드가 멈춘다.
- 저장소를 pnpm 워크스페이스와 Turborepo로 바꿨다. 블로그를 `apps/blog`로 옮겼고 `contents` 서브모듈은 앱들이 함께 읽도록 루트에 두었다. turbo가 패키지마다 검사와 빌드를 실행하고 `pnpm check`가 타입 검사와 lint, 포맷 검사, 테스트, 빌드, 하네스 대조를 차례로 돌린다. `pnpm dev`는 포트폴리오와 잠금 화면을 빌드한 뒤 블로그 개발 서버를 띄우고 `pnpm dev:portfolio`는 포트폴리오 개발 서버만 띄운다. 배포 빌드 `build:vercel`도 두 앱을 먼저 빌드한다.
- 저장소 이름을 `dev-blog`에서 `chan9yu.dev`로, 글 저장소 이름을 `dev-blog-archive`에서 `chan9yu.dev-contents`로 바꿨다. 저장소가 블로그와 포트폴리오, 공용 패키지를 함께 담고 글 저장소도 포트폴리오 내용을 담게 됐다. 패키지 스코프는 `@dev-blog`에서 `@chan9yu`로, 루트 패키지 이름은 `chan9yu.dev`로 바꿨다. GitHub가 옛 저장소 주소를 새 주소로 넘겨 준다.
- 블로그 코드를 FSD 6레이어에서 기능별 폴더로 다시 나눴다. 라우트는 `src/app`, 기능 코드는 `src/features/<기능>`, 공용 코드는 `src/shared`에 둔다. 루트 `app/`을 `src/app`으로 합쳐 라우트 파일에 페이지를 직접 구현하고 Next.js가 읽는 export만 남겼다. 의존 방향은 ESLint `import/no-restricted-paths`로 검사한다.
- 프로덕션 빌드에서 `next.config.ts`가 공개 글과 외부 글 목록을 서버 코드에 넣는다. 홈을 한 시간마다 다시 만들 때도 `contents/`를 읽지 않는다.
- frontmatter 검사가 한 글 안에서 태그가 겹치면 오류를 낸다. 날짜는 정규식 대신 Zod의 `z.iso`로 검사한다.
- 글 저장소가 블로그 글과 포트폴리오 내용을 함께 담는다. 블로그는 글과 소개, 시리즈, 외부 글 목록을 `contents/blog`에서, 포트폴리오는 `contents/portfolio`에서 읽는다.
- Node.js를 24에서 26으로(`.nvmrc`는 26.15.0), pnpm을 11에서 12.30.0으로 올렸다. Next.js는 16.5, React는 19.3, Zod는 4.6으로 올렸다. TypeScript는 6, ESLint는 9에 둔다. 의존성을 올린 2026-11-10에 typescript-eslint는 TypeScript 6.1 미만만, eslint-config-next가 쓰는 플러그인은 ESLint 9까지만 받았다.
- 하네스(에이전트가 읽는 규칙과 스킬, 에이전트 정의)를 `.agents/` 원본과 생성한 복사본으로 나눴다. `pnpm harness:sync`가 `.claude/`와 `.codex/`에 복사본을 만들고 lefthook과 CI가 `harness:check`로 원본과 복사본이 같은지 본다. 개발용 스킬과 에이전트는 `dev-blog-dev`와 리뷰어 `dev-blog-reviewer` 하나씩으로 줄였고 규칙마다 `paths`를 달아 에이전트가 그 경로의 파일을 고칠 때만 규칙을 읽는다.
- 문서를 `docs/product`, `docs/ui`, `docs/release`로 다시 나눴다. 화면 규격은 `ui`에, 브랜치와 배포, 검색 유입 운영은 `release`에 둔다. Git 규약을 `docs/release/BRANCHING.md`로, 문서 안내를 `docs/CLAUDE.md`에서 `docs/README.md`로 옮겼다.

### Removed

- 블로그의 단위와 통합 테스트 파일 39개를 지우고 Vitest와 Testing Library, MSW 의존성을 블로그에서 뺐다. 블로그에는 Playwright e2e 스펙 11개만 남기고 `layout`, `posts`, `reading`, `search` 폴더로 묶었다. `packages/mdx`와 `packages/ui`의 테스트는 그대로 둔다.
- Steiger와 `lint:arch` 스크립트, CI의 FSD 검사 단계, 루트 `pages/` 폴더를 지웠다.
- dayjs와 next-themes, clsx, tailwind-merge 의존성을 뺐다. 날짜는 `Intl.DateTimeFormat`으로 만들고 클래스는 tailwind-variants로 합친다.
- 라우트를 옮길 때마다 스크롤을 맨 위로 올리던 `ScrollReset`을 지웠다. Next.js가 라우트를 옮길 때 맨 위로 올리고 뒤로 가기에서는 위치를 되돌린다.
- frontmatter 구분선 `--`를 `---`로 바꾸던 보정을 지웠다. 보정이 본문에서 `--`로 시작하는 줄까지 바꿨고, 구분선을 잘못 쓴 글은 `validate-seo`가 빌드 전에 막는다.
- 결과물을 만든 프롬프트 기록 `docs/prompts`와 옛 로고로 아이콘을 만들던 `generate-brand-icons.mjs`를 지웠다.

### Fixed

- 이름만 바꾼 이미지가 `public/posts`로 복사되지 않던 것을 고쳤다. `copy-images.mjs`가 수정 시각만 비교했는데 이제 파일 크기도 비교한다.
- 읽기 시간 계산이 물결표 세 개로 연 코드 블록을 본문 글자로 세던 것을 고쳤다.
- 굵은 글씨로 쓴 문장을 두 줄로 나누면 한 줄로 붙어 보이던 것을 고쳤다.
- 공유 버튼을 연달아 누르면 앞에서 건 타이머가 새 알림을 일찍 닫던 것을 고쳤다.
- `global-error`가 `Error`가 아닌 값을 받으면 오류 화면에서 다시 예외가 나던 것을 고쳤다.

## [1.3.1] - 2026-08-27

### Fixed

- 발행 날짜가 읽는 사람의 시간대에 따라 하루 어긋나던 것을 고쳤다. 서버는 UTC로, 브라우저는 로컬 시간대로 그려서 UTC 15시 이후에 발행한 글 셋이 목록에서는 하루 뒤 날짜로 보이고 상세에서는 원래 날짜로 보였다. 날짜를 `Asia/Seoul`로 고정해 어디서 읽어도 저자가 발행한 날이 나온다.
- 위 불일치가 `/posts`에서 하이드레이션 오류(React #418)를 내던 것을 함께 없앴다. 서버가 보낸 목록을 React가 버리고 클라이언트에서 다시 그리고 있었다.

## [1.3.0] - 2026-08-27

v1.3.0 전면 재작성과 그 위의 기술 SEO 개선, 문서 정비다.

### Added

- 개발 가이드를 `CONTRIBUTING.md`로 분리했다. 환경 설정과 명령어, 코드 규약, Git 워크플로우, 콘텐츠 작성법을 담았다.
- 도구에 매이지 않는 규칙 본문을 `.agents/`에 두고 `.claude/`에서 링크로 읽는 구조를 도입했다.
- `AGENTS.md`를 만들고 `CLAUDE.md`를 그리로 가는 링크로 바꿨다.
- v1.3.0 재작성을 이끌 하네스를 세웠다. 에이전트 넷과 스킬 셋으로, 재작성에서 조용히 깨지는 자리(레이어 경계와 대화상자 접근성)를 만드는 사람과 보는 사람으로 갈랐다.
- 루트 metadata에 검색 엔진 소유 확인 meta(환경 변수)와 theme-color viewport, googleBot `max-image-preview:large`를 더했다.
- 브라우저에서만 드러나는 회귀를 막는 e2e 스펙을 갖췄다. 대화상자 접근성과 인쇄, 축소 모션, 정적 목록을 검사한다.
- 테스트 전략을 `.agents/rules/testing.md`에 규칙으로 못 박았다. 테스팅 트로피를 확정 전략으로 두고 층마다 소유하는 것과 지우는 기준을 적었다.
- 512px 안드로이드 아이콘을 만들어 manifest에 등록했다(설치 화면 조건 충족, maskable 포함). OG 카드와 뱃지에 심볼 마크를 넣었다.
- 프로덕션 배포가 최근 7일 안에 발행하거나 고친 글을 IndexNow(네이버와 빙)에 알린다. 실패해도 배포는 막지 않고 로그에 남긴다.
- 모든 응답에 보안 헤더 넷(nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy)을 건다.

### Changed

- 저장소를 FSD 6레이어로 전면 재작성했다. UI 프리미티브를 직접 구현해 shadcn/ui와 Radix 의존을 걷어냈고, 디자인 토큰 위에서 스타일을 다시 짰다.
- 조회수 저장을 Vercel KV에서 Upstash Redis로 옮겼다. `UPSTASH_` 접두사 환경 변수를 읽는다.
- 문서를 성격별로 나눴다. 만드는 것은 `docs/product/`, 보이는 것은 `docs/design/`, 굴리는 것은 `docs/operations/`, 생성 도구에 넣는 것은 `docs/prompts/`에 둔다.
- Node.js를 24로, pnpm을 11로 올렸다.
- 커밋 메시지 템플릿에서 이모지를 뺐다.
- 모든 페이지가 og:site_name과 og:locale, RSS 대체 링크를 낸다. Next.js의 얕은 metadata 병합으로 루트 값이 사라지던 것을 `buildMetadata`가 직접 내도록 바꿨다.
- 사이트맵에서 changefreq와 priority를 빼고 lastmod를 글 날짜에서 계산한다. 글이 한 편뿐인 태그는 사이트맵에서 빠지고 페이지는 noindex가 된다.
- RSS 저자 표기를 `dc:creator`로 바꿔 이메일을 내보내지 않는다.
- `/posts` 목록 전체가 초기 HTML에 실린다. useSearchParams가 목록을 클라이언트 렌더로 밀어내던 것을 URL 구독으로 바꿨다.
- 웹폰트를 2MB 단일 파일 preload에서 유니코드 범위 동적 서브셋으로 바꿨다. 홈 기준 폰트 전송량이 392KB로 준다.
- BlogPosting JSON-LD에 저자 URL과 dateModified, inLanguage를 더하고 About의 Person과 같은 `@id`로 이었다.

### Removed

- 에이전트 15개와 스킬 15종, 규칙 17개로 구성했던 기존 하네스를 걷어냈다.
- Playwright 설정과 e2e 스펙 5종을 지웠다.

### Fixed

- `contents` 서브모듈이 ESLint와 Prettier 검사 대상에 들어가 커밋이 막히던 문제를 고쳤다.
- lefthook이 없는 경로(`scripts/commit-msg.js`)를 부르던 것을 고쳤다.
- 테스트 스위트를 케이스 단위로 전수 판정해 단위와 컴포넌트를 323개에서 183개로, e2e 실행을 33개에서 17개로 줄였다. 커버리지는 0.35퍼센트포인트만 빠졌다.
- 세 동적 라우트를 `dynamicParams = false`로 닫아 알 수 없는 slug가 런타임에 contents/를 읽던 경로와 404 응답의 1년 CDN 캐시를 없앴다.
- 404 페이지가 홈의 canonical과 OG 카드를 달고 나가던 것을 닫았다.
- 태그 링크 href의 공백이 sitemap의 퍼센트 인코딩과 어긋나던 것을 통일했다.

## [1.2.0] - 2026-06-30

### Added

- GitHub 프로필 README에 최근 글 6개를 카드 이미지로 보여주는 뱃지를 추가했다. 새 글을 발행하면 README를 고치지 않아도 카드가 바뀐다.
- 카드를 누르면 해당 글로 바로 이동한다.
- 카드는 보는 사람의 라이트와 다크 테마를 따라간다.

## [1.1.8] - 2026-05-11

### Fixed

- 모바일에서 일부 표의 한글이 한 글자씩 끊겨 보이던 문제를 고쳤다. 표가 화면보다 넓으면 가로로 스크롤된다. ([#36](https://github.com/chan9yu/chan9yu.dev/issues/36))

## [1.1.7] - 2026-05-07

### Added

- 이미지를 크게 본 상태에서 좌우로 넘기면 넘어가는 방향대로 슬라이드된다.

### Changed

- 글 목록의 기본 화면을 격자로 바꿨다. 목록형을 골라 둔 사람은 그대로 목록형으로 열린다.
- 버전 배지를 모바일에서는 숨기고 PC에서만 보여준다.

### Fixed

- 목록과 격자를 오갈 때 첫 카드만 어색하게 튀던 움직임을 고쳤다.
- 작은 이미지를 크게 보면 억지로 늘어나 뭉개지던 문제를 고쳤다. 이제 원래 크기를 지킨다.

## [1.1.6] - 2026-05-07

### Fixed

- 화면 왼쪽 아래 버전 배지가 스크롤을 따라 밀려 올라가던 문제를 고쳤다. 이제 늘 같은 자리에 떠 있다.

## [1.1.5] - 2026-05-05

### Added

- 새 글의 제목과 설명 길이, 주소 규칙을 빌드 단계에서 검사한다. 기준에 어긋난 글은 배포되지 않는다.

### Changed

- 포스트 11편의 검색 설명문을 다시 써서 검색 결과에서 문장이 잘리지 않는다.
- 글의 수정일이 검색 엔진과 sitemap, 공유 카드에서 모두 같은 값으로 나간다.

### Removed

- 효과가 확인되지 않은 SEO 실험 기능을 걷어냈다. llms.txt 라우트와 FAQ, HowTo 구조화 데이터 등이다.

## [1.1.4] - 2026-05-04

### Added

- Footer에 현재 배포된 버전을 표시한다. 누르면 그 버전의 릴리스 노트로 간다.

### Fixed

- 모든 글에서 댓글이 보이지 않던 문제를 고쳤다. 전에 달린 댓글도 다시 나온다. ([#30](https://github.com/chan9yu/chan9yu.dev/issues/30))
- 헤더가 스크롤을 따라 밀려 올라가던 문제를 고쳤다. 이제 위에 붙어 있다.
- 글 목록의 보기 전환 버튼에서 화면이 잠깐 어긋나던 문제를 고쳤다.

## [1.1.3] - 2026-05-04

### Changed

- 스크린 리더 안내를 보강했다. 이미지 캡션과 검색 결과 개수, 댓글 불러오는 중 상태를 읽어준다.

### Fixed

- 조회수를 불러오지 못하고 오류가 나던 문제를 고쳤다. 조회수 저장소가 없는 환경에서는 0으로 보여준다.
- 글 목록을 새로 열 때 화면이 깜빡이며 어긋나던 문제를 고쳤다.

## [1.1.2] - 2026-05-04

### Fixed

- 배포 30분 뒤부터 모든 페이지가 로딩 화면에서 멈추던 문제를 근본 원인까지 고쳤다. 모든 페이지를 빌드 시점에 미리 만들어 두는 방식으로 되돌렸다.

## [1.1.1] - 2026-05-04

### Fixed

- 배포 후 모든 페이지가 로딩 화면에서 멈추던 문제에 1차 대응했다. 완전한 해결은 1.1.2다.

## [1.1.0] - 2026-05-04

첫 production 배포다.

### Added

- MDX로 쓴 글에 코드 하이라이팅과 자동 목차, 읽기 진행률, 이전과 다음 글 이동을 갖췄다.
- `Cmd/Ctrl+K`로 검색을 연다. 입력이 비어 있으면 인기 태그와 최근 글을 먼저 보여준다.
- 시리즈와 태그로 글을 모아 볼 수 있다. 태그와 시리즈 주소에 한글을 쓴다.
- 글마다 조회수를 센다.
- 글 아래에 GitHub 계정으로 남기는 댓글을 붙였다.
- 본문 이미지를 누르면 크게 볼 수 있다.
- 다크와 라이트 테마를 전환한다. 전환할 때 화면이 부드럽게 바뀌고 새로고침해도 깜빡이지 않는다.
- 모바일에서 메뉴를 서랍처럼 열고, 링크를 누르면 저절로 닫힌다.
- 검색 노출을 위해 페이지마다 메타데이터와 구조화 데이터를 넣고 sitemap과 RSS, robots.txt를 자동으로 만든다. 공유 카드 이미지도 글마다 자동 생성한다.
- 키보드만으로 전체를 쓸 수 있다. 본문 바로가기 링크와 초점 이동을 갖췄고 접근성 검사에서 심각한 문제가 없다.

[Unreleased]: https://github.com/chan9yu/chan9yu.dev/compare/v1.4.1...HEAD
[1.4.1]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.4.1
[1.4.0]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.4.0
[1.3.1]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.3.1
[1.3.0]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.3.0
[1.2.0]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.2.0
[1.1.8]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.1.8
[1.1.7]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.1.7
[1.1.6]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.1.6
[1.1.5]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.1.5
[1.1.4]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.1.4
[1.1.3]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.1.3
[1.1.2]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.1.2
[1.1.1]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.1.1
[1.1.0]: https://github.com/chan9yu/chan9yu.dev/releases/tag/v1.1.0
