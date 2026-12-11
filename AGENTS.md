# AGENTS.md

chan9yu.dev는 한국어권 프론트엔드 엔지니어를 위해 혼자 쓰는 기술 블로그다. pnpm 워크스페이스와 Turborepo로 블로그와 포트폴리오, 잠금 화면, 공용 패키지를 관리한다.

## 규칙

- 문서와 주석, 커밋 메시지, 응답은 한국어로 쓰고 코드 식별자는 영어로 쓴다. 가운뎃점과 화살표, em dash, 이모지, 한자를 쓰지 않는다
- 주석을 쓰지 않는다. 코드만 읽어서는 알 수 없는 네 가지(외부 제약, 호출 순서 가정, 우회 코드의 근거, 회귀를 막는 이유)만 예외다
- 수정 후 `pnpm check`를 통과해야 한다. UI를 바꿨으면 `pnpm test:e2e`도 통과해야 한다
- 커밋과 푸시, 브랜치 생성, PR은 사용자가 이번 작업에서 요청할 때만 한다. 규약은 `docs/release/BRANCHING.md`에 있다
- 버전 번호를 올리지 않는다. `apps/blog/package.json`의 `version`과 `CHANGELOG.md`의 새 절, 태그 이름은 사용자에게 묻고 쓴다
- 화면 동작(애니메이션, 레이아웃, 색)을 바꾸거나 버전, 태그, 배포처럼 저장소 밖에 영향을 주는 일을 하거나 무언가를 지울 때는 문서나 규칙에 맞아도 먼저 묻는다
- 의존성 추가와 삭제, 아키텍처, 빌드와 CI 설정, 공개 타입, 룰을 바꾸기 전에 묻는다
- UI는 직접 만든다. shadcn/ui와 Radix를 쓰지 않는다
- 오류를 감싸 빈 값을 돌려주지 않는다. 의미 없는 `setTimeout`과 임시 플래그, 재시도로 넘기지 않고 원인을 고친다
- `contents/`는 별도 저장소다. 글 본문을 승인 없이 고치지 않는다. 운영 환경에서는 빌드할 때만 읽는다
- 인증키와 토큰, 비밀번호는 저장소에 넣지 않는다
- Next.js 16 코드를 쓰기 전에 `apps/blog/node_modules/next/dist/docs/`의 안내를 읽는다

## 구조

| 경로                                    | 역할                                                        |
| --------------------------------------- | ----------------------------------------------------------- |
| `apps/blog`                             | Next.js 16 App Router로 블로그와 `/portfolio` 응답을 만든다 |
| `apps/portfolio`, `apps/portfolio-lock` | Vite와 React로 포트폴리오와 잠금 화면을 따로 빌드한다       |
| `packages/ui`                           | 세 앱이 디자인 토큰, 컴포넌트, 화면 모드 훅을 공유한다      |
| `packages/mdx`                          | 블로그와 포트폴리오가 MDX를 읽고 검증한다                   |
| `tools/`                                | ESLint와 TypeScript 설정을 공유한다                         |
| `contents/`                             | 비공개 글 저장소 `chan9yu/dev-blog-archive`의 서브모듈이다  |
| `scripts/`                              | 서브모듈을 받는 스크립트와 커밋 템플릿을 둔다               |

문서와 규칙에서 `src/`, `public/`, `e2e/`는 별도 표시가 없으면 `apps/blog/` 기준이다.

## 룰

작업할 파일이 `.agents/rules/`의 `paths`와 일치하면 먼저 그 규칙을 읽는다. 도구가 자동으로 읽지 않으면 직접 연다.

<!-- agents-sync:rules:begin -->

<!-- 이 표식 사이는 .agents/scripts/agents-sync.mjs가 .agents/rules의 description에서 만든다. 손으로 고치지 않는다 -->

- `architecture.md`. 블로그의 라우트와 기능별 폴더, 공용 코드의 역할과 import 규칙
- `comments.md`. 주석을 쓰는 네 경우(외부 제약, 호출 순서 가정, 우회 코드의 근거, 회귀를 막는 이유)와 쓰지 않는 주석, 지우면 동작이 깨지는 지시문 주석
- `documentation.md`. 주제별 기준 문서와 작성 규칙, 미정인 내용을 다루는 법
- `no-fallback.md`. 오류를 감싸 빈 값을 돌려주는 코드를 쓰지 않는다. 실패를 드러내거나 실패할 수 없는 설계로 바꾸고, 허용되는 축소 동작의 세 조건
- `portfolio-architecture.md`. 포트폴리오 앱의 폴더와 import 방향, 잠금 화면 앱과 나누는 것. 새 파일을 어디에 둘지 정할 때
- `seo.md`. 메타데이터와 JSON-LD, sitemap, RSS, OG 이미지, frontmatter 게이트를 코드에서 다룰 때 지키는 것. 운영 절차는 docs/release/SEO.md
- `tailwind.md`. X-[value] 임의값을 쓰지 않는다. 값은 토큰과 @utility에서 온다. 임의값을 토큰이나 @utility로 옮기는 순서와 글자 크기 토큰의 함정
- `testing.md`. 테스트 종류별 역할과 중복을 판단하는 기준, 삭제 전에 확인할 항목
- `ui.md`. UI를 직접 만들 때 지킬 것. 토큰과 프리미티브, Dialog로 대화상자를 만드는 법, WCAG 2.2 AA로 확인할 것

<!-- agents-sync:rules:end -->

## 하네스

[하네스 안내](.agents/README.md)에 따라 `.agents/` 원본만 고친 뒤 `pnpm harness:sync`를 돌린다.

- 스킬 `dev-blog-dev`. 기능을 만들거나 동작을 바꾸기 전에 읽는다
- 서브에이전트 `dev-blog-reviewer`. 구현을 끝내고 커밋하기 전에 부르는 읽기 전용 리뷰어다
- 스킬 `dev-blog-article-writing`. `contents/posts`의 글을 계획하고 쓰고 리뷰해 발행할 때 쓴다. 글쓰기 전용 에이전트는 이 스킬이 부른다

## 명령

저장소 루트에서 돌린다. 검사와 빌드는 turbo가 패키지마다 실행한다.

```bash
pnpm dev             # 포트폴리오와 잠금 화면을 빌드하고 블로그 개발 서버를 띄운다 (port 3100)
pnpm dev:portfolio   # 포트폴리오 개발 서버를 띄운다 (localhost:3200/portfolio/)
pnpm check           # 타입 검사, lint, 포맷 검사, 테스트, 빌드, 하네스 대조
pnpm test:e2e        # Playwright. 로컬에서는 dev 서버(3100)를 띄워 쓴다
pnpm format          # Prettier로 고쳐 쓴다
pnpm harness:sync    # .agents 원본으로 도구별 파일을 만든다
```

루트에 없는 스크립트는 `pnpm --filter <패키지 이름> <스크립트>`로 돌린다. 배포와 같은 조건(frontmatter SEO 게이트 포함)의 블로그 빌드는 `pnpm --filter @dev-blog/blog build:strict`다. 태스크 이름은 `type:check`다. `typecheck`가 아니다.

## 기준 문서

[문서 안내](docs/README.md)에서 작업에 맞는 기준 문서를 찾는다. 문서와 코드가 다르면 고치기 전에 차이를 보여 주고 묻는다.
