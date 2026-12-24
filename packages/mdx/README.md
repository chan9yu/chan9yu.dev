# @dev-blog/mdx

블로그와 포트폴리오는 MDX의 frontmatter 검증과 remark 플러그인을 공유한다.
<br />
블로그는 이 패키지로 목차와 읽기 시간도 계산한다.

블로그는 `apps/blog/src/shared/types/frontmatter.ts`에 스키마를 정의하고 `apps/blog/src/features/posts/server/`에서 공개 여부와 정렬 순서를 정한다.
<br />
포트폴리오는 기능별 `content/`에서 스키마와 읽을 파일을 정하고 `apps/portfolio/src/shared/lib/content.ts`에서 검증과 정렬을 맡는다.

## 쓰는 법

`apps/blog`에서 `PostFrontmatterSchema`로 글을 읽고 예상 읽기 시간을 계산한다.

```ts
import { PostFrontmatterSchema } from "./src/shared/types/frontmatter.ts";
import { getReadingTimeMinutes } from "@dev-blog/mdx";
import { listSlugs, readMdxFile } from "@dev-blog/mdx/node";

const postsDir = "../../contents/blog/posts";
for (const slug of listSlugs(postsDir)) {
	const { frontmatter, body } = readMdxFile(`${postsDir}/${slug}/index.mdx`, PostFrontmatterSchema);
	const minutes = getReadingTimeMinutes(body);
}
```

본문을 그리고 목차를 뽑는다.

```tsx
import { extractToc, rehypePlugins, remarkPlugins } from "@dev-blog/mdx/plugins";
import { MDXRemote } from "next-mdx-remote/rsc";

const toc = extractToc(body);
<MDXRemote source={body} options={{ mdxOptions: { remarkPlugins, rehypePlugins } }} />;
```

## 진입점

| 가져오는 곳             | 들어 있는 것                                                   | 실행 환경   |
| ----------------------- | -------------------------------------------------------------- | ----------- |
| `@dev-blog/mdx`         | `parseFrontmatter`, `getReadingTimeMinutes`                    | 어디서나    |
| `@dev-blog/mdx/node`    | `readMdxFile`, `readFrontmatter`, `listSlugs`                  | Node        |
| `@dev-blog/mdx/plugins` | `remarkPlugins`, `rehypePlugins`, `extractToc`, 타입 `TocItem` | 빌드와 서버 |

## 함수

- `readMdxFile(filePath, schema)`: 파일을 읽어 `{ frontmatter, body }`를 돌려준다.
  <br />
  `frontmatter`는 스키마를 통과한 값이고 `body`는 frontmatter를 뺀 본문이다
- `readFrontmatter(filePath)`: 검증하지 않은 frontmatter 객체만 돌려준다.
  <br />
  규칙을 직접 검사하는 빌드 스크립트가 쓴다
- `listSlugs(dir)`: `dir` 아래 폴더 이름을 돌려준다.
  <br />
  `@`로 시작하는 폴더(`@template`)는 뺀다
- `parseFrontmatter(schema, data, source)`: `data`를 스키마로 검증해 돌려준다.
  <br />
  틀리면 `source`와 어긋난 곳을 담아 예외를 일으킨다.
  <br />
  포트폴리오처럼 파일을 직접 읽지 않는 곳이 쓴다
- `getReadingTimeMinutes(body)`: 백틱 세 개나 물결표 세 개로 감싼 코드 블록과 수식, 이미지를 뺀다.
  <br />
  남은 글자 수를 500으로 나눠 분 단위로 올림한다. 최소 1분이다
- `extractToc(body)`: h1부터 h3까지를 `{ id, level, text }`로 뽑는다.
  <br />
  본문을 그릴 때와 같은 플러그인을 써서 rehype-slug가 붙인 id를 읽는다

스키마는 `zod`와 `zod/mini` 어느 쪽으로 만들어도 받는다.
<br />
오류 문구의 언어는 쓰는 앱의 zod 설정을 따른다.

YAML의 따옴표 없는 날짜(`date: 2026-04-15`)는 `Date`로 바꾸지 않고 문자열로 둔다.

## 플러그인

- `remarkPlugins`: GFM, 한글 조사가 붙은 굵게와 취소선(`**"인용"**이다`), 줄바꿈 한 번을 `<br>`로 바꾸기.
  <br />
  포트폴리오는 이 목록 앞에 frontmatter 플러그인을, 뒤에 자기 `<Section>` 검사를 붙인다
- `rehypePlugins`: 제목 id(rehype-slug)와 코드 하이라이트(Shiki).
  <br />
  테마는 라이트 `github-light-high-contrast`, 다크 `github-dark-high-contrast`이고 색은 CSS 변수로만 내보낸다.
  <br />
  쓰는 앱이 CSS에서 화면 모드에 맞는 변수를 고른다.
  <br />
  하이라이트할 언어는 `src/plugins.ts`의 `SHIKI_OPTIONS`에 적은 것만 불러온다

## Node에서 바로 읽기

블로그 `scripts/*.mjs`가 빌드 없이 `node`로 이 패키지를 가져온다.
<br />
Node 26은 TS 파일의 타입만 지우고 실행해서 두 가지를 지킨다.

- 패키지 안 상대 import에 `.ts` 확장자를 적는다.
  <br />
  앱의 tsc가 이 import를 받도록 공용 `tsconfig.strict.json`에 `allowImportingTsExtensions`를 켰다
- enum처럼 타입만 지워서는 JS가 되지 않는 문법을 쓰지 않는다.
  <br />
  공용 `tsconfig.node.json`의 `erasableSyntaxOnly`가 막는다
