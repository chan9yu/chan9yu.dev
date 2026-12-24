---
description: 토큰과 프리미티브로 UI를 만들고 Dialog 동작과 WCAG 2.2 AA 기준을 확인하는 법을 정한다.
paths:
  - "apps/blog/src/**/*.tsx"
  - "apps/blog/src/shared/styles/**"
  - "apps/portfolio/src/**/*.tsx"
  - "apps/portfolio-lock/src/**/*.tsx"
  - "packages/ui/src/**/*.tsx"
---

# UI

루트 `AGENTS.md`의 UI 규칙을 따른다. 토큰과 모션, 프리미티브 목록은 [디자인 기준](../../docs/ui/DESIGN.md), 배치와 접근성 요구는 [화면 명세](../../docs/ui/DESIGN-SPEC.md)를 따른다.

## 프리미티브

- 쓰는 곳이 없는 프리미티브는 미리 만들지 않는다. `Tooltip`과 `Skeleton`은 사용처가 없어도 유지한다
- `packages/ui`의 변형은 `tailwind.md`의 기준대로 컴포넌트 파일 위쪽에 `tv`로 정의한다
- 필요한 값이 토큰에 없으면 토큰을 늘린다. 디자인 문서에 없는 값을 지어서 채우지 않고 묻는다

## 대화상자 계열

블로그와 포트폴리오에서 새 대화상자는 `@dev-blog/ui`의 `Dialog`로 만든다(`packages/ui/src/components/dialog/`). `Dialog`는 네이티브 `dialog`의 `showModal()`을 호출하고 Tab 순환과 포커스 복원, 스크롤 잠금을 처리한다. `Drawer`는 이 동작을 그대로 쓰고 열리는 방향을 지정한다.

브라우저가 이미 주는 것은 다시 확인하지 않는다. 모달 의미와 역할(`aria-modal`이 DOM에 없어도 정상), ESC 닫기, top layer 밖의 포커스 차단이다.

다음 동작을 테스트한다. Tab 순서와 포커스 복귀, 스크롤바로 인한 가로 이동은 e2e로 확인한다.

1. 열리면 포커스가 안으로 들어간다
2. Tab과 Shift+Tab이 밖으로 새지 않는다
3. 닫으면 열었던 요소로 포커스가 돌아간다. 다른 곳으로 보내려면 `finalFocusRef`를 넘긴다. 모바일 목차는 고른 제목으로 보낸다
4. 제목은 `DialogTitle`로 적는다. `Dialog`가 `aria-labelledby`로 잇는다. 화면에 제목이 없으면 `sr-only`로 넣는다
5. 겹쳐 열었을 때 ESC가 맨 위 하나만 닫는다
6. 열린 동안 뒤가 스크롤되지 않고 화면이 가로로 튀지 않는다
7. 안에서 시작한 드래그가 밖에서 끝나도 닫히지 않는다

## 접근성 판정

- 기준은 WCAG 2.2 AA다. 터치 대상은 AA(2.5.8)의 24x24px이고 예외 넷(인라인, 간격, 동등, 필수)을 적용해 판정한다. 44x44px은 AAA라 기준으로 쓰지 않는다
- 위치를 옮기는 효과에는 `motion-safe:`를 붙인다
- 실행하지 못한 항목은 미확인으로 적는다
