---
name: dev-blog-dev
description: dev-blog 저장소에서 기능을 만들거나 동작을 바꿀 때 따르는 순서. 기준 문서에서 요구사항을 확인하고 만든 뒤 검사와 리뷰, 문서를 맞춘다. 화면이나 컴포넌트, 라우트, 콘텐츠 파이프라인, SEO 산출물, 빌드 설정을 새로 만들거나 고쳐 달라는 요청에 쓴다.
---

# dev-blog 개발 순서

## 1. 무엇을 만드는지 확인한다

- 블로그 기능은 `docs/product/SPEC.md`에서 동작을, `docs/ui/DESIGN-SPEC.md`에서 화면을 읽는다. 색과 글자, 모션 값은 `docs/ui/DESIGN.md`에 있다
- 포트폴리오의 범위와 결정 이력은 프로젝트 위키에서 확인한다. 위키 경로는 `docs/README.md`에 있다
- 정해지지 않은 값이 필요하면 지어서 채우지 않고 멈춰서 묻는다

## 2. 어디에 둘지 정한다

- 블로그 코드는 `apps/blog`에 둔다. `.agents/rules/architecture.md`에 따라 화면은 `src/app/routes`에서 조합하고 응답은 `src/app/api-routes`에서 만든다. 기능은 `src/features`, 공용 코드는 `src/shared`에 둔다
- 포트폴리오와 잠금 화면은 `.agents/rules/portfolio-architecture.md`를 따른다
- 여러 앱이 함께 쓸 설정은 `tools/` 아래 패키지에 둔다

## 3. 만든다

- Next.js 16 API는 `apps/blog/node_modules/next/dist/docs/`의 안내를 읽고 쓴다
- UI는 `.agents/rules/ui.md`, 메타데이터와 sitemap, RSS는 `.agents/rules/seo.md`를 따른다
- 의존성이나 빌드, CI 설정을 바꿔야 하면 먼저 묻는다

## 4. 확인한다

- `pnpm check`를 돌린다
- UI를 바꿨으면 `pnpm test:e2e`를 돌리고 브라우저에서 본다. 보지 못했으면 보지 못했다고 알린다
- 서브에이전트 `dev-blog-reviewer`에게 변경 사항을 검토해 달라고 요청한다

## 5. 남긴다

- 동작 규칙이 바뀌었으면 같은 작업에서 문서를 고친다
- 커밋과 푸시는 사용자가 요청할 때만 한다. 규약은 `docs/release/BRANCHING.md`에 있다
