# 운영 안내서

기능별 동작은 [기능 명세](../product/SPEC.md)를 따른다.

## 배포 파이프라인

Vercel이 프로덕션과 미리보기를 모두 만든다. 도메인은 `chan9yu.dev`다. 이 값이 `apps/blog/src/shared/config/site.ts`에 있고 canonical과 OG, sitemap이 전부 여기서 나온다.

www와 http 주소는 Vercel 도메인 설정이 `https://chan9yu.dev`로 308 리다이렉트한다. 저장소 코드에는 없는 설정이라 프로젝트를 새로 만들거나 도메인을 옮길 때 대시보드에서 함께 옮겨야 한다.

Vercel 대시보드에서 Root Directory를 `apps/blog`로 지정한다. Install Command와 Build Command는 이 폴더에서 실행한다. 아래의 `public/`과 `scripts/`도 이 폴더 기준이다.

1. `pnpm install:vercel`이 저장소 루트의 `scripts/clone-contents.sh`를 불러 `.gitmodules`의 주소를 토큰이 붙은 형태로 바꿔 contents 서브모듈을 받고 워크스페이스 전체의 의존성을 설치한다
2. `pnpm build:vercel`이 포트폴리오(`apps/portfolio`)와 잠금 화면(`apps/portfolio-lock`)을 빌드하고 `pnpm build:strict`를 실행한다
3. `prebuild`가 글의 SEO 규칙을 검사하고 이미지를 `public/`으로 복사한다. 이어서 Next.js가 `STRICT_FRONTMATTER=1`로 블로그를 빌드하고 두 앱의 빌드 결과를 `/portfolio` 라우트 함수에 포함한다
4. `scripts/notify-indexnow.mjs`가 최근 7일 안에 발행하거나 고친 공개 글을 찾는다. `VERCEL_ENV`가 `production`이고 대상 글이 있으면 홈과 글 목록, 대상 글 주소를 IndexNow에 보낸다

네이버와 빙은 IndexNow를 받는다. 구글 색인은 sitemap과 Search Console로 관리한다. 알림이 실패하면 빌드 로그에서 `[indexnow]`를 찾는다. 네트워크 오류와 HTTP 오류는 배포를 막지 않지만 키 파일이 잘못됐거나 글 날짜를 읽지 못하면 스크립트가 중단된다.

알림은 빌드 직후에 보낸다. 새 배포를 도메인에 연결하기 전에 검색 엔진이 방문하면 404를 받을 수 있다. 로컬에서는 `apps/blog`에서 `node scripts/notify-indexnow.mjs`로 대상 글 수를 확인한다.

SEO 규칙을 어기면 로컬 `pnpm build`도 실패한다. SEO 검사를 통과한 글이 스키마 검증에서 실패하면 로컬 일반 빌드는 경고를 남기고 그 글만 건너뛴다. 발행 전에는 저장소 루트에서 `pnpm --filter @chan9yu/blog build:strict`로 배포와 같은 기준을 적용한다.

### Storybook 배포

디자인 시스템(`packages/ui`)의 Storybook은 GitHub Pages에 배포한다. 주소는 [chan9yu.github.io/chan9yu.dev](https://chan9yu.github.io/chan9yu.dev/)다.

`.github/workflows/storybook.yaml`은 두 경우에 실행된다.

- `packages/ui/` 아래 파일이나 이 워크플로 파일을 고친 커밋이 `main`에 푸시될 때
- GitHub의 Actions 화면에서 직접 실행할 때

글만 발행하는 병합은 `packages/ui/`를 바꾸지 않아 Storybook을 다시 빌드하지 않는다.

빌드 작업이 `pnpm --filter @chan9yu/ui build:storybook`으로 `packages/ui/storybook-static`을 만들어 올리고 배포 작업이 그 파일을 `github-pages` 환경에 배포한다. Storybook 빌드는 contents 서브모듈을 읽지 않는다. 그래서 워크플로는 서브모듈과 `REPO_CLONE_TOKEN` 없이 저장소를 받는다.

다시 배포하려면 저장소의 Actions 화면에서 Storybook 워크플로를 고르고 Run workflow에서 `main` 브랜치로 실행한다. 명령줄에서는 `gh workflow run storybook.yaml --ref main`을 쓴다. `github-pages` 환경이 `main`의 배포만 받으므로 다른 브랜치에서 실행하면 배포 작업이 실패한다.

PR 검사(`.github/workflows/ci.yaml`)는 Storybook을 빌드하지 않는다. 빌드가 실패하면 배포 작업이 실행되지 않고 Pages에는 직전 배포가 남는다.

Pages 주소에는 저장소 이름이 들어간다. 저장소 이름을 바꾸면 주소가 `https://chan9yu.github.io/<새 이름>/`으로 바뀌고 GitHub는 옛 주소를 새 주소로 넘겨 주지 않는다. GitHub 문서 [Renaming a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository)에서 2026년 12월 24일에 확인했다. 이름을 바꿀 때는 이 문서와 `README.md`, `CONTRIBUTING.md`, `packages/ui/README.md`에 적은 주소를 함께 고친다.

## 환경 변수

| 키                                                                                                                        | 없을 때 벌어지는 일                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                                                                                    | Vercel 프로덕션에서는 `SITE_METADATA.url`, 그 외에는 `https://`와 `VERCEL_URL`을 합친 주소를 쓴다. 배포 주소도 없으면 `http://localhost:3100`을 쓴다 |
| `GITHUB_REPO_CLONE_TOKEN`                                                                                                 | 서브모듈을 받지 못해 빌드가 멈춘다                                                                                                                   |
| `NEXT_PUBLIC_GISCUS_REPO`와 `NEXT_PUBLIC_GISCUS_REPO_ID`, `NEXT_PUBLIC_GISCUS_CATEGORY`, `NEXT_PUBLIC_GISCUS_CATEGORY_ID` | 넷 중 하나라도 빠지면 댓글 자리에 안내 문구만 뜬다                                                                                                   |
| `UPSTASH_REDIS_REST_URL`과 `UPSTASH_REDIS_REST_TOKEN`                                                                     | 하나라도 빠지면 조회수가 0으로 보이고 인기 글이 최신순이 된다. 포트폴리오 비밀번호 확인은 500으로 실패한다                                           |
| `PORTFOLIO_PASSWORD`                                                                                                      | 포트폴리오 잠금 화면은 뜨지만 비밀번호 확인이 500으로 실패해 아무도 열 수 없다                                                                       |
| `NEXT_PUBLIC_NAVER_SITE_VERIFICATION`                                                                                     | 네이버 소유 확인 meta가 나가지 않아 소유 확인이 풀릴 수 있다                                                                                         |

소유 확인 키는 검색 엔진 등록에만 쓰이고 없어도 사이트 동작은 그대로다. 구글은 DNS TXT 레코드로 소유를 확인해서 환경 변수가 필요 없다. 등록 절차는 [검색 엔진 등록](SEO.md#검색-엔진-등록)에 있다.

토큰은 권한을 최소로 발급한다. 서브모듈 토큰은 읽기 전용이면 충분하다.

## 포트폴리오 잠금

블로그의 `src/app/portfolio/[[...path]]/route.ts`가 `/portfolio` 요청을 받는다. 쿠키가 없으면 화면 요청에 잠금 화면(`apps/portfolio-lock/dist`)으로 응답한다. 비밀번호가 맞으면 세션 쿠키를 설정하고 잠금 앱이 페이지를 다시 열어 포트폴리오(`apps/portfolio/dist`)를 받는다.

- 회사에 주는 링크는 `https://chan9yu.dev/portfolio?password=<비밀번호>`다. 잠금 화면이 주소에서 비밀번호를 지우고 직접 입력한 것과 같은 방법으로 확인한다
- 비밀번호를 바꾸려면 Vercel에서 `PORTFOLIO_PASSWORD`를 고치고 다시 배포한다. 예전 링크와 이미 잠금을 푼 브라우저가 모두 다시 잠긴다
- 같은 IP에서 5번 틀리면 10분 동안 맞는 비밀번호도 받지 않는다. 먼저 풀어야 하면 Upstash에서 `portfolio:unlock:failed:<IP>` 키를 지운다
- 브라우저 콘솔의 `[portfolio-lock]` 경고로 네트워크 실패와 예상 밖의 HTTP 상태를 구분한다. `apps/portfolio-lock/src/utils/unlock.ts`는 비밀번호나 주소를 기록하지 않는다
- `/portfolio`가 500이면 함수 로그를 본다. `[portfolio]`로 시작하는 줄은 환경 변수나 요청 헤더가 빠진 경우다. `portfolio-lock/dist/index.html`이나 `portfolio/dist/index.html`을 열지 못했다는 `ENOENT`면 배포 빌드에서 잠금 화면이나 포트폴리오 빌드가 빠진 것이다

## 보안 헤더

`apps/blog/next.config.ts`의 `headers()`가 모든 응답에 Content-Security-Policy를 붙인다. 배포 환경에서 스크립트와 스타일은 블로그와 giscus(`https://giscus.app`)에서, iframe은 giscus에서만 불러온다. 이미지는 블로그와 `data:`, `blob:`만 허용한다. 정적 페이지를 유지하려고 nonce를 쓰지 않아 인라인 스크립트와 스타일은 `'unsafe-inline'`으로 허용한다.

다른 출처의 스크립트나 iframe, 이미지, 글꼴을 새로 쓰면 이 목록에 그 출처를 더해야 한다. 더하지 않으면 브라우저가 막고 콘솔에 CSP 위반만 남는다. 글 본문에 다른 사이트의 이미지를 직접 걸어도 같다. Vercel 미리보기 배포의 댓글 도구 모음(`vercel.live`)은 허용 목록에 없어 뜨지 않는다.

## IndexNow 키

저장소에 공개 키 파일을 둔다. `apps/blog/public/6bac183b5f6519f851dec941bff4131bc5e72a4ecc691a83491f0e39b4a18182.txt`이고 파일 내용은 파일 이름과 같은 64자 문자열 하나다. 검색 엔진이 이 주소를 열어 우리가 도메인 주인인지 확인한다.

키를 바꾸려면 `openssl rand -hex 32`로 새 키를 만들어 같은 이름 규칙의 파일을 `public/`에 두고, `scripts/notify-indexnow.mjs`의 `INDEXNOW_KEY` 상수를 같은 값으로 고친 뒤 이전 키 파일을 지운다. 스크립트가 상수와 파일 내용을 대조해 다르면 예외를 일으키므로 한쪽만 고치면 미리보기 빌드에서 바로 걸린다.

## 릴리스 절차

[main으로 올리기](BRANCHING.md#main으로-올리기)에 따라 PR을 열고 병합한 뒤 태그를 올린다. 커밋과 PR, 태그 푸시는 사용자가 그때그때 요청할 때만 한다.

## 릴리스 전 검증

### 성능

측정은 배포된 미리보기 URL에서 한다. 로컬 개발 서버는 최적화가 꺼져 있어 값을 믿을 수 없다.

| 지표 | 기준       | 재는 곳                            |
| ---- | ---------- | ---------------------------------- |
| LCP  | 2.5초 미만 | PageSpeed Insights 모바일          |
| INP  | 200ms 미만 | PageSpeed Insights, Speed Insights |
| CLS  | 0.1 미만   | PageSpeed Insights                 |

최소한 홈과 포스트 상세, 포스트 목록 세 경로를 잰다. 포스트 상세는 이미지가 많은 글로 고른다.

LCP가 늘면 목록 첫 썸네일에 `loading="eager"`가 있는지, CLS가 커지면 이미지 공간을 미리 확보했는지 확인한다. INP가 나빠지면 무거운 컴포넌트를 정적으로 가져오는지 살핀다.

### 기능

배포 후 확인한다.

- 최근 글이 홈과 목록, RSS, sitemap에 나오는가
- 조회수가 숫자로 뜨는가. 계속 0이면 Redis 설정을 보고 대시가 보이면 `/api/views` 응답을 본다
- 댓글이 붙는가. 안내 문구가 보이면 giscus 키를 본다
- 새 글의 OG 카드가 공유 미리보기에서 제대로 렌더되는가

## 장애 복구

### 서브모듈을 받지 못해 빌드가 실패할 때

토큰이 만료됐는지 먼저 본다. 만료됐으면 GitHub에서 토큰을 다시 발급해 Vercel 환경 변수에 넣고 다시 배포한다. 로컬에서는 `git submodule sync`와 `git submodule update --remote --recursive`로 같은 상황을 재현할 수 있다.

토큰은 만료일이 있으므로 미리 달력에 적어둔다.

### 조회수가 안 보일 때

조회수가 실패해도 페이지는 열린다. Redis가 없거나 Redis 호출이 실패하면 조회수가 0으로 보이고 인기 글이 최신순이 된다. `/api/views` 요청 자체가 실패하면 숫자 대신 대시가 뜬다. 긴급한 장애는 아니므로 Redis 상태와 함수 로그를 확인한 뒤 고친다.

### 페이지가 열리지 않을 때

빌드 로그와 런타임 로그를 확인한다. 런타임에 콘텐츠 파일을 읽다 실패했다면 파일을 읽는 코드를 빌드 단계로 옮긴다. 오류를 빈 값으로 바꾸면 검색 색인이 비어도 알아차리기 어렵다.

되돌려야 하면 Vercel 대시보드에서 직전 배포를 프로덕션으로 승격한다.
