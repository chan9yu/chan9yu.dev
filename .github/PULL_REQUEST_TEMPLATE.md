## 변경 사항

<!-- 무엇을 왜 바꿨는지 목록으로 적는다 -->

-

## 관련 문서

<!-- 이 PR에서 고친 문서만 남기고 나머지 줄은 지운다 -->

- `docs/product/PRD.md` 범위 또는 성공 기준
- `docs/product/SPEC.md` 기능 또는 기술 결정
- `docs/product/ROADMAP.md` 작업 순서 또는 하지 않기로 한 것
- `docs/ui/DESIGN.md` 토큰 또는 디자인 시스템
- `docs/ui/DESIGN-SPEC.md` 화면 또는 공통 컴포넌트
- `docs/release/RUNBOOK.md` 배포와 장애 대응
- `docs/release/SEO.md` 코드 밖 SEO 작업

공개 API나 동작 규칙을 바꿨다면 위 문서를 이 PR에서 함께 고친다.

## 검증

<!-- CI는 타입, ESLint 규칙과 의존 방향, Prettier 형식, 하네스 일치 여부를 검사하고 Vitest와 Playwright를 실행한다. 아래에는 직접 확인한 내용을 표시한다. -->

- [ ] 개발 서버에서 바꾼 동작을 확인했다

UI를 바꿨다면 다음 항목도 확인한다.

- [ ] 라이트와 다크 모드에서 확인했다
- [ ] 모바일 세로, 태블릿, PC 폭에서 배치를 확인했다
- [ ] 키보드만으로 조작 가능하고 포커스 표시가 보인다

## 병합 방법

**merge commit 또는 rebase merge로 병합해 주세요. squash는 쓰지 않습니다.**

squash로 병합하면 개별 커밋 이력이 사라지고 다음 PR에서 같은 충돌을 다시 풀어야 할 수 있습니다.
