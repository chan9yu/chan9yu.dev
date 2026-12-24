---
description: 임의값 대신 토큰과 @utility를 쓰는 순서와 글자 스타일을 적용하는 법을 정한다.
paths:
  - "apps/**/*.{tsx,css}"
  - "packages/ui/src/**/*.{tsx,css}"
---

# Tailwind 클래스

## 값 선택

`p-[18px]`, `text-[13px]`, `max-w-[600px]` 같은 임의값을 쓰지 않는다.

1. 공용 값은 `packages/ui/src/styles/theme.css`에서 찾는다. 블로그 전용 값은 `src/shared/styles/tokens.css`와 `globals.css`의 `@theme inline`을 확인한다. 덮어쓰지 않은 Tailwind 기본 토큰도 쓸 수 있다
2. 여러 곳에서 쓰는 값이면 토큰을 만든다. 블로그에서는 `tokens.css`에 값을 두고 `globals.css`에서 별칭을 정한다
3. 그리드 열 구성, 뷰포트 기준 최대 높이, 전환 속성 목록처럼 Tailwind 토큰으로 표현하기 어려운 값은 `@utility`로 정의한다
4. 한 곳에서만 쓰는 값이면 가까운 토큰을 쓴다. 차이가 눈에 띄면 바꾸기 전에 사용자에게 묻는다

블로그의 태그 필터 열은 `globals.css`에서 정의한다.

```css
@utility grid-tag-rail {
	grid-template-columns: var(--rail-tags) minmax(0, 1fr);
}
```

## 클래스를 쓰는 곳

블로그와 포트폴리오, 잠금 앱에서 클래스를 고르는 표를 상수로 빼지 않는다. 값이 둘이면 `className`에서 조건으로 고르고 셋 이상이면 컴포넌트 파일 위쪽에 `@dev-blog/ui`의 `tv`로 정의한다.

고정 클래스는 JSX의 `className`에 쓴다. 한 줄이 길면 `cn("배치와 크기", "면", "글자", "상태", "반응형")`처럼 역할별로 나누고 조건부 값을 뒤에 둔다. 앱에서는 `@dev-blog/ui`의 `cn`을 가져온다.

- `packages/ui`에서는 컴포넌트 파일 위쪽에 `src/utils/cn.ts`의 `tv`로 변형을 정의한다. 같이 바뀌는 요소는 `slots`로 묶는다. 긴 클래스는 배열로 나누고 외부 클래스는 `cn`으로 합친다
- VS Code의 `tailwindCSS.classFunctions`와 Prettier의 `tailwindFunctions`에 `cn`과 `tv`를 등록한다. `tailwindStylesheet`는 앱별 스타일시트를 가리킨다
- `@utility` 안에서 `@apply`로 클래스를 묶지 않는다. `prose.css`에서 MDX 본문처럼 JSX에 클래스를 직접 쓸 수 없는 요소에만 `@apply`를 쓴다

## 글자 크기

`text-body-md`, `text-caption-md`처럼 공용 글자 스타일 하나로 크기, 줄 높이, 자간, 굵기를 정한다. `text-sm`, `leading-*`, `tracking-*`, `font-bold`를 따로 붙이지 않는다.

`--text-*` 토큰과 짝을 이루는 `--text-*--line-height`가 있으면 Tailwind는 줄 높이도 지정한다. 글자 크기를 바꿀 때는 기본 토큰에서 물려받은 줄 높이와 기존 `leading-*`의 우선순위도 확인한다. 크기만 지정할 토큰에는 줄 높이를 짝지어 두지 않는다.

## 확인하는 법

저장소 루트에서 임의값을 찾는다.

```bash
grep -rnoE "(^|[\" ])[a-z-]+-\[[^]]+\]" apps/blog/src --include="*.tsx" --include="*.ts"
```

임의값은 값 선택 절에 따라 바꾼다. Tailwind 기본 글자 크기 클래스도 남기지 않는다.

```bash
grep -rnoE "(^|[^a-zA-Z0-9-])text-(xs|sm|base|lg|[2-9]?xl)([^a-zA-Z0-9-]|$)" apps/blog/src --include='*.tsx' --include='*.ts'
```
