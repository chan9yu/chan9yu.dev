---
name: dev-blog-dev
description: chan9yu.dev에서 화면, 컴포넌트, 라우트, 콘텐츠 처리, SEO 산출물, 빌드 설정을 만들거나 바꿀 때 따른다.
---

# 개발 순서

## 작업 전

[문서 안내](../../../docs/README.md)에서 블로그 동작과 화면 기준, 포트폴리오 범위를 정한 위키를 찾는다. 값이 미정이거나 코드와 문서가 다르면 차이를 설명하고 묻는다. 동작 규칙이 바뀌면 같은 작업에서 문서를 먼저 고친다.

## 구현

루트 `AGENTS.md`에서 먼저 승인을 받아야 하는 작업과 Next.js 16 문서 경로를 확인한다. Next.js 코드를 쓰기 전에 설치된 버전의 안내를 읽는다.

- 블로그는 `.agents/rules/architecture.md`, 포트폴리오와 잠금 화면은 `.agents/rules/portfolio-architecture.md`를 따른다
- UI는 `ui.md`와 `tailwind.md`, 메타데이터와 sitemap, RSS는 `seo.md`를 따른다
- 여러 앱에서 쓰는 설정은 `tools/`의 패키지에 둔다

## 검사와 리뷰

저장소 루트에서 `pnpm check`를 돌린다. UI를 바꿨으면 `pnpm test:e2e`도 돌리고 브라우저에서 확인한다. 보지 못한 화면은 보고에 적는다. 구현을 마치면 `dev-blog-reviewer`에게 변경 사항 검토를 요청한다.

커밋과 푸시는 사용자가 이번에 요청했을 때만 [브랜치 규약](../../../docs/release/BRANCHING.md)에 따라 한다.
