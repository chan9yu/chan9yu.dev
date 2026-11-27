# AGENTS.md

chan9yu 개발 블로그. 한국어권 프론트엔드 엔지니어를 위한 1인 저자 기술 블로그(chan9yu.dev)다. 블로그 앱과 함께 쓰는 설정 패키지를 pnpm 워크스페이스와 Turborepo로 묶는다.

## 규칙

- 문서와 주석, 커밋 메시지, 응답은 한국어. 코드 식별자는 영어. 가운뎃점과 화살표, em dash, 이모지, 한자를 쓰지 않는다
- 주석을 쓰지 않는다. 코드만 읽어서는 알 수 없는 넷(외부 제약, 호출 순서 가정, 우회 코드의 근거, 회귀를 막는 이유)만 예외다
- 고친 뒤 `pnpm check`가 통과해야 끝난 것이다. UI를 바꿨으면 `pnpm test:e2e`도 통과해야 한다
- 커밋과 푸시, 브랜치 생성, PR은 사용자가 그때 요청할 때만 한다. 지난번 승인이 이번 작업까지 이어지지 않는다. 규약은 `docs/release/BRANCHING.md`에 있다
- 버전 번호를 올리지 않는다. `apps/blog/package.json`의 `version`과 `CHANGELOG.md`의 새 절, 태그 이름은 사용자에게 묻고 쓴다
- 근거가 있다는 것과 승인을 받았다는 것은 다르다. 화면에 보이는 동작(애니메이션, 레이아웃, 색)이나 저장소 밖으로 나가는 것(버전, 태그, 배포)을 바꾸거나 무언가를 지울 때는 문서에 있거나 규칙에 맞아도 먼저 묻는다
- 의존성 추가와 삭제, 아키텍처, 빌드와 CI 설정, 공개 타입, 룰을 바꾸기 전에 묻는다
- UI는 직접 만든다. shadcn/ui와 Radix를 쓰지 않는다
- 오류를 감싸 빈 값을 돌려주지 않는다. 의미 없는 `setTimeout`과 임시 플래그, 재시도로 넘기지 않고 원인을 고친다
- `contents/`는 별도 저장소다. 글 본문을 승인 없이 고치지 않는다. 블로그는 빌드할 때만 읽는다
- 인증키와 토큰, 비밀번호는 저장소에 넣지 않는다
- Next.js 16은 학습한 내용과 다르다. 코드를 쓰기 전에 `apps/blog/node_modules/next/dist/docs/`의 안내를 읽는다

## 구조

| 자리                      | 무엇                                                                                                                                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `apps/blog`               | 블로그. Next.js 16 App Router와 FSD. 폴더 구조는 `.agents/rules/architecture.md`                                                                                                                       |
| `apps/portfolio`          | 포트폴리오. Vite와 React. 폴더 구조는 `.agents/rules/portfolio-architecture.md`. 블로그의 `/portfolio` 라우트가 잠금을 푼 사람에게 내준다. 화면은 피그마대로 껍데기를 만들었고 문서 본문은 하나만 있다 |
| `apps/portfolio-lock`     | 포트폴리오 잠금 화면. Vite와 React. 블로그의 `/portfolio` 라우트가 잠금을 풀지 않은 요청에 내준다                                                                                                      |
| `packages/ui`             | 블로그와 포트폴리오가 함께 쓰는 디자인 시스템. 파운데이션 토큰과 본문 글꼴(Pretendard), 화면 모드 훅, Button, Input                                                                                    |
| `packages/mdx`            | 블로그와 포트폴리오가 함께 쓰는 MDX 처리. frontmatter 검증과 문서 읽기, 목차와 읽기 시간, remark와 rehype 플러그인                                                                                     |
| `tools/eslint-config`     | 함께 쓰는 ESLint 설정                                                                                                                                                                                  |
| `tools/typescript-config` | 함께 쓰는 TypeScript 설정                                                                                                                                                                              |
| `contents`                | 글 저장소 `chan9yu/dev-blog-archive`의 서브모듈. private이라 받을 때 토큰이 필요하다                                                                                                                   |
| `scripts`                 | 서브모듈 받기와 커밋 템플릿                                                                                                                                                                            |
| `docs/`                   | 기준 문서. 어느 문서가 무엇을 답하는지는 `docs/README.md`                                                                                                                                              |
| `.agents/`                | 룰과 스킬, 서브에이전트의 원본. 고치는 법은 `.agents/README.md`                                                                                                                                        |

룰과 문서에서 `src/`와 `app/`, `public/`, `e2e/`처럼 앱 안을 가리키는 경로는 `apps/blog/` 기준이다.

## 룰

`.agents/rules/`가 본문이다. 룰마다 `paths`가 있고 그 패턴의 파일을 만질 때 읽는다. 룰을 스스로 읽지 않는 도구는 작업 전에 그 룰 파일을 직접 연다.

<!-- agents-sync:rules:begin -->

<!-- 이 표식 사이는 .agents/scripts/agents-sync.mjs가 .agents/rules의 description에서 만든다. 손으로 고치지 않는다 -->

- `architecture.md`. 블로그 앱의 폴더와 FSD 레이어, 라우트 파일, 슬라이스 경계. 새 파일을 어디에 둘지 정할 때
- `comments.md`. 주석을 쓰는 네 경우(외부 제약, 호출 순서 가정, 우회 코드의 근거, 회귀를 막는 이유)와 쓰지 않는 주석, 지우면 동작이 깨지는 지시문 주석
- `documentation.md`. 문서를 어디에 쓰는지와 정해지지 않은 것을 다루는 법, 쓰는 법이 적힌 곳
- `no-fallback.md`. 오류를 감싸 빈 값을 돌려주는 코드를 쓰지 않는다. 실패를 드러내거나 실패할 수 없는 설계로 바꾸고, 허용되는 축소 동작의 세 조건
- `portfolio-architecture.md`. 포트폴리오 앱의 폴더와 import 방향, 잠금 화면 앱과 나누는 것. 새 파일을 어디에 둘지 정할 때
- `seo.md`. 메타데이터와 JSON-LD, sitemap, RSS, OG 이미지, frontmatter 게이트를 코드에서 다룰 때 지키는 것. 운영 절차는 docs/release/SEO.md
- `tailwind.md`. X-[value] 임의값을 쓰지 않는다. 값은 토큰과 @utility에서 온다. 임의값을 토큰이나 @utility로 옮기는 순서와 글자 크기 토큰의 함정
- `testing.md`. 테스트를 쓰거나 지울 때 지킬 것. 테스팅 트로피와 층마다 맡는 것, 지우는 기준과 지우면 안 되는 것
- `ui.md`. UI를 직접 만들 때 지킬 것. 토큰과 프리미티브, 대화상자 계열을 Dialog 위에 얹는 법, WCAG 2.2 AA로 확인할 것

<!-- agents-sync:rules:end -->

## 하네스

`.claude/`와 `.codex/`의 룰과 스킬, 서브에이전트는 `.agents/`에서 만든 복사본이다. 복사본을 고치지 않고 원본을 고친 뒤 `pnpm harness:sync`를 돌린다.

- 스킬 `dev-blog-dev`. 기능을 만들거나 동작을 바꾸기 전에 읽는다
- 서브에이전트 `dev-blog-reviewer`. 구현을 끝내고 커밋하기 전에 부르는 읽기 전용 리뷰어다
- 스킬 `dev-blog-article-writing`. `contents/posts`의 글을 계획하고 쓰고 리뷰해 발행할 때 쓴다. 이름이 `dev-blog-article-`로 시작하는 서브에이전트 여섯은 이 스킬이 부른다

## 명령

저장소 루트에서 돌린다. 검사와 빌드는 turbo가 패키지마다 실행한다.

```bash
pnpm dev             # 포트폴리오와 잠금 화면을 빌드하고 블로그 개발 서버를 띄운다 (port 3100)
pnpm dev:portfolio   # 포트폴리오 개발 서버를 띄운다 (localhost:3200/portfolio/)
pnpm check           # 타입 검사, lint, Steiger, 포맷 검사, 테스트, 빌드, 하네스 대조
pnpm test:e2e        # Playwright. 로컬에서는 dev 서버(3100)를 띄워 쓴다
pnpm format          # Prettier로 고쳐 쓴다
pnpm harness:sync    # .agents 원본을 도구 자리로 복사한다
```

루트에 없는 스크립트는 `pnpm --filter <패키지 이름> <스크립트>`로 돌린다. 배포와 같은 조건(frontmatter SEO 게이트 포함)의 블로그 빌드는 `pnpm --filter @dev-blog/blog build:strict`다. 태스크 이름은 `type:check`다. `typecheck`가 아니다.

## 기준 문서

무엇을 만드는지는 `docs/product/PRD.md`, 어떻게 동작하는지는 `docs/product/SPEC.md`, 화면은 `docs/ui/DESIGN-SPEC.md`, 색과 글자, 모션 값은 `docs/ui/DESIGN.md`, 배포와 장애 대응은 `docs/release/RUNBOOK.md`가 답한다. 문서와 코드가 어긋나면 고치기 전에 어긋난 곳을 보여주고 묻는다.
