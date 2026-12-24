# @chan9yu/ui

블로그와 포트폴리오, 잠금 화면이 함께 쓰는 디자인 시스템이다.
<br />
각 앱의 번들러가 TypeScript 원본을 컴파일한다.
<br />
[프리미티브 목록](../../docs/ui/DESIGN.md#프리미티브-목록)에서 쓰임에 맞는 컴포넌트를 찾는다.

파일과 식별자 이름, 컴포넌트 props 선언은 [이름과 props](../../CONTRIBUTING.md#이름과-props)를 따른다.

## 컴포넌트 폴더

`src/components/` 아래에 공개 컴포넌트별로 폴더를 둔다. `DialogTitle`은 `Dialog`와 같은 폴더에 둔다.
<br />
구현과 스토리는 `button.tsx`, `button.stories.tsx`처럼 이름을 맞춘다.
<br />
실패하면 어떤 동작이 깨졌는지 설명할 수 있는 테스트만 `button.test.tsx`로 옆에 둔다.

컴포넌트 파일에는 `tv` 변형 정의와 props 타입, 컴포넌트 하나만 둔다.
<br />
props를 구성하는 타입은 `src/types/`, 상수는 `src/constants/`, 공용 함수는 `src/utils/`에 둔다.
<br />
`useClipboard`는 `src/hooks/`에, 화면 모드 훅은 `src/color-scheme/`에 둔다.

컴포넌트 하나만 쓰는 훅과 컨텍스트, 보조 함수와 하위 컴포넌트는 `internal/`에 둔다.
<br />
내부 파일은 직접 가져오고 `index.ts`를 만들지 않는다.
<br />
함께 바뀌는 요소는 `tv`의 `slots`로 묶는다.
<br />
앱과 패키지는 `src/utils/cn.ts`에서 내보내는 `tv`와 `cn`으로 같은 토큰 병합 규칙을 적용한다.

## 진입점

| 가져오는 곳                | 들어 있는 것                                                                                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@chan9yu/ui/styles.css`   | 토큰을 CSS 변수와 Tailwind 테마로 내보낸 스타일. 컴포넌트 클래스 탐지                                                                                  |
| `@chan9yu/ui/tokens`       | 토큰 값 객체. CSS를 쓸 수 없는 곳(OG 이미지, canvas, `element.animate`)에서 쓴다                                                                       |
| `@chan9yu/ui`              | 공용 컴포넌트와 각 Props 타입, `cn`, `tv`, `useColorScheme`, `useClipboard`. 타입 `ButtonKind`, `ButtonSize`, `InputSize`, `ColorScheme`, `CopyStatus` |
| `@chan9yu/ui/color-scheme` | 화면 모드 저장 키와 `<head>`에 넣는 첫 화면 스크립트. React와 DOM 타입 없이 불러온다                                                                   |

- 모달과 시트는 `Dialog`, `Drawer`를 쓴다.
  <br />
  `showModal()`로 열면 내부에서 Tab 초점이 순환하고 배경 스크롤이 잠긴다. 패널 안에서 시작한 드래그를 밖에서 끝내도 닫히지 않는다.
  <br />
  패널 폭과 배치는 `panelClassName`으로 정한다.
  - 제목은 `DialogTitle`로 적는다.
    <br />
    `Dialog`가 `aria-labelledby`로 제목을 대화상자 이름에 연결한다.
    <br />
    화면에 제목이 없으면 `className="sr-only"`를 준다.
  - 닫힐 때 초점은 열었던 요소로 돌아간다.
    <br />
    다른 곳으로 보내려면 `finalFocusRef`에 그 요소를 가리키는 ref를 넘긴다(모바일 목차가 고른 제목으로 보낸다).
  - 양수 `tabindex`는 작은 값부터 같은 값은 문서 순서로 돌지만 기본 탭 순서를 권장한다.
    <br />
    이름과 소속 폼이 같은 라디오 그룹은 초점이 있는 항목, 선택한 항목, 첫 항목 순으로 하나만 순환 경계에 넣는다.
- `Toast`는 `role="status"`로 결과를 알린다.
  <br />
  알림을 띄우는 쪽에서 표시 시간을 정한다.
- `useClipboard(feedbackDurationMs)`가 반환하는 `copy(text)`를 호출하면 복사 결과에 따라 `status`가 `copied`나 `failed`로 바뀌고 지정한 시간 뒤 `idle`로 돌아온다.
  <br />
  다시 복사하면 시간을 처음부터 다시 센다.
- `Tooltip`은 자식 요소 하나를 감싼다.
  <br />
  포인터를 올리면 0.5초 뒤에, 키보드로 초점을 옮기면 바로 열린다.
  <br />
  Esc로 닫는다.
  <br />
  `src/components/tooltip/internal/use-tooltip-interaction.ts`가 입력과 타이머를 관리한다.
  <br />
  말풍선은 `popover="manual"`로 맨 위 층에 그리고 CSS 앵커 위치(`position-area`, `position-try-fallbacks: flip-block`)로 트리거 위나 아래 4px에 붙인다.
  <br />
  자식은 `style`과 `aria-describedby`를 받아 DOM 요소에 넘겨야 한다.
- `Spinner`는 기본 크기가 `sm`이고 `shouldInheritColor`가 참이면 현재 글자색으로 회전하는 선을 그린다.
- `ProgressBar`는 `value`(0에서 1)를 채움 막대와 `aria-valuenow`로 알린다.
  <br />
  채움 막대와 바탕의 대비는 3:1 이상이다. 장식인 바탕 막대에는 3:1 대비 기준을 적용하지 않는다(WCAG 1.4.11).
  <br />
  스크롤처럼 자주 바뀌는 값은 React 렌더 없이 ref로 요소의 CSS 변수 `--progress`와 `aria-valuenow`를 직접 갱신해도 된다.
  <br />
  블로그의 읽기 진행 막대가 그렇게 쓴다.
- `Button`은 기본으로 버튼을, `Tag`는 정적인 `span`을 그린다.
  <br />
  둘 다 링크로 쓸 때는 `as="a"`와 `href`를 함께 주거나 `as={Link}`로 링크 컴포넌트를 넘긴다.
  <br />
  Next Link에는 `href`, React Router Link에는 `to`를 준다.

## 앱에 연결하기

앱의 전역 CSS에서 Tailwind 다음에 가져온다.
<br />
패키지 CSS가 자기 컴포넌트 폴더를 `@source`로 등록하므로 앱이 따로 적지 않아도 컴포넌트 클래스가 만들어진다.

```css
@import "tailwindcss";
@import "@chan9yu/ui/styles.css";
```

코드에서 토큰 값이 필요하면 CSS 변수를 `getComputedStyle`로 읽지 말고 `@chan9yu/ui/tokens`에서 가져온다.
<br />
배포 빌드가 CSS를 줄이면서 `--duration-slow: 400ms`를 `.4s`로 바꿔 써서, `parseFloat`로 읽으면 0.4로 읽는다.

## 화면 모드

`useColorScheme()`이 `<html>`의 `dark` 클래스를 읽고 바꾼다. 색 변수와 `dark:` 변형은 이 클래스를 따른다.
<br />
돌려주는 `colorScheme`은 `"light"`, `"dark"`이고 서버에서 그릴 때는 `null`이다.
<br />
서버 렌더링과 hydration이 같은 값으로 그려진 뒤에 실제 값으로 다시 그린다.

- 고른 값은 localStorage `theme`에 `"light"`나 `"dark"`로 저장한다.
  <br />
  블로그와 포트폴리오, 잠금 화면이 이 키를 함께 써서 같은 화면 모드를 쓴다.
  <br />
  값이 없거나 `"system"`이면 운영체제 설정을 따르고, 설정이 바뀌면 함께 바뀐다
- 화면 모드를 바꾸는 동안 CSS transition을 끈다
- `setColorScheme`으로 바꿀 때는 View Transitions로 화면 전체를 크로스페이드한다.
  <br />
  시간은 `@chan9yu/ui/styles.css`가 `--duration-slow`(400ms)로 정하고, 이 CSS를 읽지 않는 앱은 브라우저 기본값으로 바뀐다.
  <br />
  전환하는 400ms 동안은 화면이 클릭을 받지 않는다
- 브라우저가 View Transitions를 지원하지 않거나 모션 줄이기 설정이면 바로 바뀐다.
  <br />
  다른 탭이나 운영체제 설정을 따라 바뀔 때도 크로스페이드하지 않는다
- 다른 탭에서 바꾸면 `storage` 이벤트로 따라 바꾼다
- 첫 화면이 깜박이지 않게 `@chan9yu/ui/color-scheme`의 `colorSchemeScript`를 `<head>`에서 그리기 전에 실행한다.
  <br />
  Vite 앱은 `vite.config.ts`의 `transformIndexHtml`로 넣고, 블로그는 루트 레이아웃의 `<head>`에 `<script>`로 넣는다
- `light` 클래스는 붙이지 않는다

본문 글꼴 `Pretendard Variable`은 이 CSS가 `pretendard` 패키지에서 불러온다.
<br />
코드 글꼴 `JetBrains Mono`는 테마가 이름만 가리키니 쓰는 앱이 불러온다.

## 파운데이션

토큰은 CSS 변수와 Tailwind 클래스, TypeScript 값으로 제공한다.
<br />
이름은 피그마 변수 이름(`color/bg/default`)에서 `/`를 `-`로 바꾼 것이다.

| 토큰      | CSS 변수                               | Tailwind 클래스                      | TS                               |
| --------- | -------------------------------------- | ------------------------------------ | -------------------------------- |
| 색 22개   | `--color-bg-default`                   | `bg-bg-default`, `text-text-primary` | `color.light["bg-default"]`      |
| 원시 색   | 없음                                   | 없음                                 | `palette.purple[700]`            |
| 글자 28개 | `--text-body-md`와 줄 높이, 자간, 굵기 | `text-body-md`                       | `textStyle["body-md"]`           |
| 간격      | `--spacing` (4px 단위)                 | `p-4`, `gap-2`                       | `spacingUnitPx`, `spacePx`       |
| 모서리    | `--radius-12`                          | `rounded-12`, `rounded-full`         | `radiusPx["12"]`                 |
| 그림자    | `--shadow-window`                      | `shadow-sm`, `shadow-window`         | `shadow.window`                  |
| 움직임    | `--duration-fast`, `--ease-move`       | `duration-fast`, `ease-move`         | `durationMs.fast`, `easing.move` |

색은 의미 이름만 클래스로 만든다.
<br />
원시 색(`palette`)은 의미 색을 정의할 때만 쓴다.
<br />
`transition-colors`의 기본 시간과 곡선은 `duration-fast`와 `ease-out`이다.

## 컴포넌트

### Button

```tsx
<Button kind="filled" size="md" onClick={handleSave}>
	저장
</Button>
```

- `className`은 받지 않는다.
  <br />
  모양과 크기는 `kind`와 `size`로 정한다
- `kind`: `filled`(기본), `tinted`, `gray`, `plain`
- `size`: `lg`(기본, 높이 50), `md`(40), `sm`(32)
- `type`을 주지 않으면 `button`이다.
  <br />
  폼을 제출하려면 `type="submit"`을 준다
- `isLoading`과 `disabled`는 기본 버튼에서만 받는다.
  <br />
  Next.js에서 `Button`에 `isLoading`을 주는 컴포넌트는 클라이언트 컴포넌트여야 한다.
  <br />
  `isLoading`이 참이면 키보드 초점을 유지하도록 `aria-disabled`와 `aria-busy`를 붙이고 클릭과 제출을 막는다.
  <br />
  링크에서도 `kind`, `size`, `leadingIcon`을 쓸 수 있다

```tsx
import Link from "next/link";

<Button as="a" href="mailto:me@example.com">메일 보내기</Button>
<Button as={Link} href="/posts" kind="gray" size="md">전체 포스트</Button>
```

### Input

```tsx
<Input aria-label="검색" placeholder="프로젝트와 글 검색" leadingIcon={<Search />} />
<Input
	type="password"
	aria-label="비밀번호"
	submitLabel="잠금 풀기"
	submitIcon={<ArrowRight />}
	isInvalid={isFailed}
	errorMessage="다시 입력해 주세요."
/>
<Input variant="inset" label="이메일" />
```

- `variant`: `pill`(기본)과 `inset`.
  <br />
  inset은 높이 58 하나이고 `label`을 칸 안에 레이블로 보여 준다
- `size`(pill만): `lg`(기본, 48), `md`(40), `sm`(32).
  <br />
  네이티브 `size` 속성은 받지 않는다
- pill은 화면에 보이는 레이블이 없다.
  <br />
  `aria-label`이나 `<label htmlFor>`로 이름을 준다
- 입력 칸에 `:focus-visible`이 적용되면 오류 여부와 관계없이 테두리에서 2px 떨어진 곳에 2px 초점선을 그린다.
  <br />
  제출 버튼에 초점이 있으면 버튼에만 표시한다
- `isInvalid`가 참이면 테두리가 오류 색이 되고 `aria-invalid`가 붙는다.
  <br />
  `errorMessage`는 그때만 칸 아래에 나오고 입력 칸의 설명(`aria-describedby`)에 더해진다
- 테두리와 제출 버튼의 클래스를 덮어쓰려면 `classNames={{ outline, submit }}`을 쓴다(pill만).
  <br />
  칸 안의 요소를 CSS 선택자로 골라 덮지 않는다
- `isInvalid`를 켤 때는 무엇이 왜 틀렸는지 글로 알린다.
  <br />
  `errorMessage`를 주거나, 칸 밖에 둔 오류 문구를 `aria-describedby`로 잇는다(잠금 화면의 비밀번호 칸이 이 방식이다).
  <br />
  테두리 색만으로 오류를 알리지 않는다(WCAG 3.3.1)
- `leadingIcon`에는 앱이 앞 아이콘을 넘기고 입력 칸이 크기와 색을 정한다.
  <br />
  피그마 아이콘은 크기와 상관없이 선 굵기가 2px이라 Lucide라면 `nonScalingStroke`를 준다
- `shortcut`은 단축키(`⌘K`)를 화면에만 표시한다. 보조 기술에도 알리려면 `aria-keyshortcuts`를 함께 준다
- `submitLabel`과 `submitIcon`: 둘을 함께 주면 칸 끝에 제출 버튼을 둔다.
  <br />
  `submitLabel`이 버튼의 이름이 되고 버튼은 감싼 폼을 제출한다.
  <br />
  아이콘 크기와 색은 버튼이 정한다
- `className`은 칸을 감싼 바깥 요소에 들어간다.
  <br />
  나머지 네이티브 속성은 `<input>`에 들어간다

## 토큰을 고칠 때

토큰을 바꾸면 `src/tokens/`의 TypeScript 파일과 `src/styles/theme.css`를 함께 고친다.
<br />
Tailwind 클래스는 CSS를, `cn`과 `@chan9yu/ui/tokens`는 TypeScript 파일을 읽는다. 두 값이 일치하는지 자동으로 검사하지 않는다.

## Storybook

색과 글자, 간격과 모서리, 그림자, 움직임은 `docs/`의 MDX에 설명한다.
<br />
Storybook 11과 CSF 4(`preview.meta`, `meta.story`)를 쓴다.

```bash
pnpm --filter @chan9yu/ui storybook         # 개발 서버. localhost:3300
pnpm --filter @chan9yu/ui build:storybook   # 정적 빌드. storybook-static/
```

`packages/ui`를 고친 커밋이 `main`에 들어가면 `.github/workflows/storybook.yaml`이 정적 빌드를 GitHub Pages에 배포한다. 주소는 [chan9yu.github.io/chan9yu.dev](https://chan9yu.github.io/chan9yu.dev/)다.
<br />
GitHub Pages는 `/chan9yu.dev/` 아래에서 파일을 주므로 `.storybook/main.ts`의 글꼴과 파비콘 주소는 `./`로 시작하는 상대 경로로 쓴다.
<br />
다시 배포하는 방법은 [Storybook 배포](../../docs/release/RUNBOOK.md#storybook-배포)에 있다.

첫 페이지는 `docs/introduction.mdx`의 소개다.
<br />
사이드바 순서는 `.storybook/main.ts`의 `stories` 목록 순서를 따른다.
<br />
`definePreview`의 `storySort`는 정적 빌드의 사이드바 순서에 반영되지 않는다.

Storybook을 처음 열면 운영체제의 화면 모드를 따른다.
<br />
도구 막대에서 화면 모드를 바꾸면 사이드바와 도구 막대, 문서 페이지, 컴포넌트 미리보기가 함께 바뀐다.

`.storybook/manager.ts`와 `.storybook/themed-docs-container.tsx`는 `.storybook/theme.ts`의 `THEMES`를 쓴다.
<br />
관리자는 `setOptions`로 테마를 바꾸고 문서는 `.storybook/color-scheme-global.ts`가 미리보기의 `<html>`에 적용하는 화면 모드를 구독한다.

이벤트 핸들러는 `fn()`으로 받아 Actions 패널에 남긴다.
<br />
접근성 검사(`a11y.test`)는 `todo`라 Accessibility 탭에 경고로만 보인다.
<br />
스토리를 테스트로 돌리는 `@storybook/addon-vitest`는 쓰지 않는다.
<br />
스토리 파일은 패키지 CSS의 `@source`에서 빠져 앱 번들에 클래스가 섞이지 않는다.
<br />
`pnpm check`는 Storybook을 빌드하지 않는다.
