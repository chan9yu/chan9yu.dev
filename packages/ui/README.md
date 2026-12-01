# @dev-blog/ui

포트폴리오와 잠금 화면이 함께 쓰는 디자인 시스템이다. 파운데이션 토큰과 공용 컴포넌트(Button, Input), 토큰에 맞춰 클래스를 병합하는 `cn`을 내보낸다. 값의 원본은 피그마 파일의 디자인 시스템 페이지(`Foundations`, `Shared components` 보드)다.

빌드 단계가 없는 내부 패키지다. 앱의 번들러가 TS 원본을 그대로 컴파일한다. Next 16의 App Router와 Vite는 워크스페이스 패키지를 따로 설정하지 않아도 변환한다.

파일과 식별자 이름, 컴포넌트 props 선언은 [이름과 props](../../CONTRIBUTING.md#이름과-props)를 따른다.

## 진입점

| 가져오는 곳                 | 들어 있는 것                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------ |
| `@dev-blog/ui/styles.css`   | 토큰을 CSS 변수와 Tailwind 테마로 내보낸 스타일. 컴포넌트 클래스 탐지                |
| `@dev-blog/ui/tokens`       | 토큰 값 객체. CSS를 쓸 수 없는 곳(OG 이미지, canvas, `element.animate`)에서 쓴다     |
| `@dev-blog/ui`              | `Button`, `buttonStyles`, `Input`, `cn`, `useColorScheme`                            |
| `@dev-blog/ui/color-scheme` | 화면 모드 저장 키와 `<head>`에 넣는 첫 화면 스크립트. React와 DOM 타입 없이 불러온다 |

## 앱에 연결하기

앱의 전역 CSS에서 Tailwind 다음에 가져온다. 패키지 CSS가 자기 컴포넌트 폴더를 `@source`로 등록하므로 앱이 따로 적지 않아도 컴포넌트 클래스가 만들어진다.

```css
@import "tailwindcss";
@import "@dev-blog/ui/styles.css";
```

코드에서 토큰 값이 필요하면 CSS 변수를 `getComputedStyle`로 읽지 말고 `@dev-blog/ui/tokens`에서 가져온다. 배포 빌드가 CSS를 줄이면서 `--duration-slow: 400ms`를 `.4s`로 바꿔 써서, `parseFloat`로 읽으면 400이 아니라 0.4가 나온다.

어두운 화면은 조상 요소에 `dark` 클래스를 붙여 켠다. 색 변수가 바뀌고 `dark:` 변형도 같은 클래스를 따른다.

## 화면 모드

`useColorScheme()`이 `<html>`의 `dark` 클래스를 읽고 바꾼다. 돌려주는 `colorScheme`은 `"light"`, `"dark"`이고 서버에서 그릴 때는 `null`이다. 서버 렌더링과 hydration이 같은 값으로 그려진 뒤에 실제 값으로 다시 그린다.

- 고른 값은 localStorage `theme`에 `"light"`나 `"dark"`로 저장한다. 블로그가 쓰는 next-themes의 기본 키와 같아서 블로그와 포트폴리오가 같은 화면 모드를 쓴다. 값이 없거나 next-themes가 저장한 `"system"`이면 운영체제 설정을 따르고, 설정이 바뀌면 함께 바뀐다
- 화면 모드를 바꾸는 동안 CSS transition을 끈다. next-themes의 `disableTransitionOnChange`와 같다
- `setColorScheme`으로 바꿀 때는 View Transitions로 화면 전체를 크로스페이드한다. 시간은 `@dev-blog/ui/styles.css`가 `--duration-slow`(400ms)로 정하고, 이 CSS를 읽지 않는 앱은 브라우저 기본값으로 바뀐다. 전환하는 400ms 동안은 화면이 클릭을 받지 않는다
- 브라우저가 View Transitions를 지원하지 않거나 모션 줄이기 설정이면 바로 바뀐다. 다른 탭이나 운영체제 설정을 따라 바뀔 때도 크로스페이드하지 않는다
- 다른 탭에서 바꾸면 `storage` 이벤트로 따라 바꾼다
- 첫 화면이 깜박이지 않게 `@dev-blog/ui/color-scheme`의 `colorSchemeScript`를 `<head>`에서 그리기 전에 실행한다. Vite 앱은 `vite.config.ts`의 `transformIndexHtml`로 넣고, Next 앱에서 이 훅을 쓴다면 루트 레이아웃의 `<head>`에 `<script>`로 넣는다
- next-themes와 다른 점이 하나 있다. `light` 클래스는 붙이지 않는다. 블로그 CSS는 `.dark`만 본다

블로그는 next-themes를 쓰며 테마 토글에서 직접 300ms 동안 크로스페이드한다.

본문 글꼴 `Pretendard Variable`은 이 CSS가 `pretendard` 패키지에서 불러온다. 코드 글꼴 `JetBrains Mono`는 테마가 이름만 가리키니 쓰는 앱이 불러온다.

## 파운데이션

토큰은 CSS 변수와 Tailwind 클래스, TypeScript 값으로 제공한다. 이름은 피그마 변수 이름(`color/bg/default`)에서 `/`를 `-`로 바꾼 것이다.

| 토큰      | CSS 변수                               | Tailwind 클래스                      | TS                               |
| --------- | -------------------------------------- | ------------------------------------ | -------------------------------- |
| 색 21개   | `--color-bg-default`                   | `bg-bg-default`, `text-text-primary` | `color.light["bg-default"]`      |
| 원시 색   | 없음                                   | 없음                                 | `palette.purple[700]`            |
| 글자 14개 | `--text-body-md`와 줄 높이, 자간, 굵기 | `text-body-md`                       | `textStyle["body-md"]`           |
| 간격      | `--spacing` (4px 단위)                 | `p-4`, `gap-2`                       | `spacingUnitPx`, `spacePx`       |
| 모서리    | `--radius-12`                          | `rounded-12`, `rounded-full`         | `radiusPx["12"]`                 |
| 그림자    | `--shadow-window`                      | `shadow-sm`, `shadow-window`         | `shadow.window`                  |
| 움직임    | `--duration-fast`, `--ease-move`       | `duration-fast`, `ease-move`         | `durationMs.fast`, `easing.move` |

색은 의미 이름만 클래스로 만든다. 원시 색(`palette`)은 의미 색을 정의할 때만 쓴다. `transition-colors`의 기본 시간과 곡선은 `duration-fast`와 `ease-out`이다.

## 컴포넌트

### Button

```tsx
<Button kind="filled" size="md" onClick={handleSave}>
	저장
</Button>
```

- `kind`: `filled`(기본), `tinted`, `gray`, `plain`
- `size`: `lg`(기본, 높이 50), `md`(40), `sm`(32)
- `type`을 주지 않으면 `button`이다. 폼을 제출하려면 `type="submit"`을 준다
- 링크를 버튼 모양으로 만들 때는 `buttonStyles({ kind, size })`를 `className`에 넣는다

### Input

```tsx
<Input aria-label="검색" placeholder="프로젝트와 글 검색" leadingIcon={<Search />} />
<Input
	type="password"
	aria-label="비밀번호"
	submitLabel="잠금 풀기"
	submitIcon={<ArrowRight />}
	invalid={failed}
	errorMessage="다시 입력해 주세요."
/>
<Input variant="inset" label="이메일" />
```

- `variant`: `pill`(기본)과 `inset`. inset은 높이 58 하나이고 `label`이 칸 안의 이름표가 된다
- `size`(pill만): `lg`(기본, 48), `md`(40), `sm`(32). 네이티브 `size` 속성은 받지 않는다
- pill은 화면에 이름표가 없다. `aria-label`이나 `<label htmlFor>`로 이름을 준다
- `invalid`가 참이면 테두리가 오류 색이 되고 `aria-invalid`가 붙는다. `errorMessage`는 그때만 칸 아래에 나오고 입력 칸의 설명(`aria-describedby`)에 더해진다
- `leadingIcon`: 앞 아이콘. 크기와 색은 칸이 정한다. 아이콘은 패키지에 없고 앱이 넣는다. 피그마 아이콘은 크기와 상관없이 선 굵기가 2px이라 Lucide라면 `nonScalingStroke`를 준다
- `shortcut`: 단축키 표시(`⌘K`). 보조 기술에는 숨긴다. 단축키를 알리려면 `aria-keyshortcuts`를 함께 준다
- `submitLabel`과 `submitIcon`: 둘을 함께 주면 칸 끝에 제출 버튼을 둔다. `submitLabel`이 버튼의 이름이 되고 버튼은 감싼 폼을 제출한다. 아이콘 크기와 색은 버튼이 정한다
- `className`은 칸을 감싼 바깥 요소에 들어간다. 나머지 네이티브 속성은 `<input>`에 들어간다

## 토큰을 고칠 때

같은 값이 `src/tokens/`의 TS 파일과 `src/styles/theme.css`에 함께 있다. Tailwind 클래스는 `theme.css`를 읽고 `cn`과 `@dev-blog/ui/tokens`는 TS 파일을 읽는다. 토큰을 고치면 두 곳을 함께 고친다. 어긋나도 잡는 검사가 없다.
