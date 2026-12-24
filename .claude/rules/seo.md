---
description: 메타데이터와 JSON-LD, sitemap, RSS, OG 이미지, frontmatter를 구현하고 검증하는 기준을 정한다.
paths:
  - "apps/blog/src/shared/seo/**"
  - "apps/blog/src/shared/config/**"
  - "apps/blog/src/shared/types/tag.ts"
  - "apps/blog/src/shared/types/frontmatter.ts"
  - "apps/blog/src/shared/lib/slug.ts"
  - "apps/blog/src/features/posts/server/**"
  - "apps/blog/src/app/**"
  - "apps/blog/scripts/**"
---

# SEO 규약

운영 절차와 외부 지침을 확인한 날짜는 [검색 유입 운영](../../docs/release/SEO.md)에 적는다.

## 메타데이터

페이지마다 `src/shared/seo/build-metadata.ts`의 `buildMetadata`를 호출한다. 글 목록과 본문, 공유 카드가 같은 내용을 설명하도록 쓴다. 글에 없는 내용이나 저자의 경력 연수를 추측해 넣지 않는다.

Next.js는 페이지가 `openGraph`나 `alternates`를 지정하면 상위 레이아웃의 같은 항목 전체를 교체한다. 그래서 `buildMetadata`가 대표 주소, `og:site_name`과 `og:locale`, RSS 링크, X 카드를 함께 만든다. 이미지 크기를 알 때만 치수를 넣는다. 썸네일을 지정하지 않은 페이지는 제목으로 `/og` 이미지를 만든다.

| `SITE_METADATA` 필드 | 값                 | 쓰는 곳                                                                                            |
| -------------------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| `siteName`           | chan9yu 기술블로그 | `og:site_name`과 홈의 `WebSite.name`                                                               |
| `name`               | chan9yu            | 제목 접미사, 사이트 대체 이름, 저자 활동명, 공유 이미지, 매니페스트의 짧은 이름, 탐색 경로 첫 항목 |
| `author`             | 여찬규             | 글의 저자, 소개 페이지의 이름, RSS의 `dc:creator`                                                  |

홈과 RSS 채널, 매니페스트에는 같은 제목과 설명을 쓴다. 루트 레이아웃이 `metadataBase`와 제목 형식(`%s | chan9yu`)을 지정한다. 페이지는 대표 주소와 공유 주소에 같은 경로를 쓴다. 공개 글에는 저자 이름과 소개 페이지의 절대 주소를 함께 넣는다. 글의 `updated`가 있을 때만 Open Graph와 JSON-LD에 수정일을 넣는다.

루트 레이아웃에서 다음 항목을 관리한다.

- `robots.googleBot`에 `max-image-preview: large`와 `max-snippet: -1`, `max-video-preview: -1`을 지정한다
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`과 `NEXT_PUBLIC_NAVER_SITE_VERIFICATION`에서 앞뒤 공백을 없앤 뒤 값이 없으면 소유 확인 태그를 만들지 않는다
- `themeColor`는 `src/app/layout.tsx`의 `viewport`에서 지정한다

글이나 태그, 시리즈가 없으면 `NOT_FOUND_METADATA`를 반환한다. 404 페이지에 홈의 대표 주소와 공유 카드가 남지 않도록 `alternates.canonical`과 `openGraph`, `twitter`를 `null`로 지정한다. 비공개 글은 `noindex, nofollow`, 글이 한 편인 태그는 `noindex, follow`로 둔다.

### 페이지 파일에서 메타데이터를 내보낸다

`src/app/`의 `page.tsx`마다 `metadata`나 `generateMetadata`를 내보낸다. 빠뜨려도 자동 검사는 통과하고 페이지 제목에 루트 기본값이 들어간다. 페이지를 추가하거나 옮기면 개발 서버(포트 3100)나 빌드 결과에서 페이지를 열어 `head`의 `title`과 `canonical`, `og:title` 값을 확인한다.

Next.js는 `dynamicParams` 같은 설정을 라우트 파일에서 직접 읽는다. 다른 파일에서 다시 내보내면 빌드가 실패한다. 동적 라우트 파일에 `export const dynamicParams = false;`를 직접 선언한다.

글과 태그, 시리즈 상세 페이지와 최근 글 배지 라우트 둘에서 `generateStaticParams` 목록에 없는 주소가 404인지 빌드 결과로 확인한다. 운영 중에 `contents/`를 읽지 않도록 한다. 비공개 글도 주소를 직접 열면 200을 반환하도록 글 상세 목록에 넣는다.

## JSON-LD

`src/shared/seo/json-ld.ts`에서 데이터를 만들고 `JsonLdScript`로 렌더링한다. 직렬화한 문자열의 `<`는 유니코드 이스케이프로 바꾼다.

| 페이지                      | 구조화 데이터                    | 함수                     |
| --------------------------- | -------------------------------- | ------------------------ |
| 홈                          | `WebSite`                        | `buildWebSiteJsonLd`     |
| 공개 글                     | `BlogPosting`                    | `buildBlogPostingJsonLd` |
| 공개 글과 태그, 시리즈 상세 | `BreadcrumbList`                 | `buildBreadcrumbJsonLd`  |
| 저자 소개                   | `ProfilePage`와 그 안의 `Person` | `buildProfilePageJsonLd` |

홈과 글, 저자 소개는 같은 `@id`(`{siteUrl}/about#person`)로 저자를 가리킨다. 저자 소개의 `sameAs`에는 공개 프로필 주소만 넣는다. 글의 대표 이미지는 썸네일을 우선하고 썸네일이 없을 때만 제목으로 만든 이미지를 사용한다.

비공개 글에서는 글과 탐색 경로의 구조화 데이터를 생략한다. 탐색 경로 첫 항목은 `SITE_METADATA.name`을 쓴다. 라우트를 옮긴 뒤에는 HTML의 `script[type="application/ld+json"]`을 확인한다.

`SearchAction`과 `FAQPage`, `HowTo`는 이 블로그에서 쓰지 않는다. 구글 검색을 위해 `llms.txt`를 만들지 않는다.

## sitemap

`src/shared/seo/build-sitemap-entries.ts`에서 항목을 만들고 `src/app/sitemap.ts`에서 내보낸다. `changefreq`와 `priority`는 넣지 않는다. `lastmod`에는 빌드 시각을 쓰지 않는다.

| 대상                             | 포함 기준과 `lastmod`                                                                                                  |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 홈, `/posts`, `/series`, `/tags` | 공개 글과 외부 글을 합쳐 가장 최근의 `updated ?? date`를 쓴다                                                          |
| `/about`                         | 글에서 날짜를 구할 수 없으므로 수정일을 생략한다                                                                       |
| 글 상세                          | 공개 글만 넣고 각 글의 `updated ?? date`를 쓴다. 외부 글 주소는 뺀다                                                   |
| 시리즈                           | 모두 넣고 소속 글 중 가장 최근 날짜를 쓴다. 외부 글은 묶지 않는다                                                      |
| 태그                             | 외부 글까지 세어 `src/shared/types/tag.ts`의 `TAG_INDEX_MIN_POSTS` 이상이면 넣는다. 수정일도 외부 글을 포함해 계산한다 |

태그 상세의 noindex도 같은 상수로 정한다. 날짜를 구할 수 없으면 `lastmod`를 생략한다.

## RSS

`src/shared/seo/build-rss-feed.ts`에서 최신 공개 글을 `RSS_ITEM_LIMIT`만큼 RSS 2.0 XML로 내보낸다. `src/app/rss/route.ts`는 `force-static`이고 응답에 `s-maxage=3600` 캐시를 건다. 편수를 적을 때는 상수를 확인한다.

저자는 `dc:creator`에 이름만 적는다. RSS 2.0의 `<author>`는 이메일 주소를 요구하는 필드라 그대로 쓰면 피드에 이메일이 공개된다. `dc` 네임스페이스는 `<rss>` 여는 태그에 선언한다.

`lastBuildDate`는 실어 보낸 글들의 `updated ?? date` 중 가장 최근 값이다. 공개 글이 없으면 이 항목을 생략한다. 응답 시각을 수정일로 쓰지 않는다.

## /og 이미지

`src/app/og/route.tsx`는 `force-dynamic`이고 기본 런타임인 Node.js를 쓴다. `node:fs`로 `src/shared/assets/fonts`를 읽으므로 Edge 런타임에서는 폰트를 불러올 수 없다.

- 폰트는 Pretendard Regular(400)와 Bold(700) 2종이다. `src/shared/config/fonts.ts`가 모듈 로드 시점에 읽는다
- 크기는 `OG_IMAGE_SIZE`(1200x630) 하나에서 나온다. 라우트와 `buildMetadata`, 기본 이미지가 같은 상수를 본다. 숫자를 다시 적지 않는다
- title은 80자, tag는 32자에서 자른다
- thumbnail 파라미터가 있으면 302로 원본에 넘긴다. 루트 상대 경로이거나 요청 호스트 또는 `SITE_METADATA.url` 호스트의 http(s) URL일 때만이다. 다른 호스트는 무시하고 기본 이미지를 그린다
- 응답에 `public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`을 건다. 302로 넘기는 경우도 같은 헤더를 쓴다. `force-dynamic`이라 CDN이 캐시하지 않으면 SNS 크롤러가 올 때마다 Satori가 새로 그린다

### 배경과 기본 이미지는 디자인 자산이다

배경을 CSS 그라데이션으로 그리지 않는다. `src/shared/config/brand.ts`가 `og-background.jpg`를 base64로 읽어 Satori에 넘긴다.

홈은 Satori를 거치지 않고 `public/images/og-default.jpg`를 그대로 쓴다. 로고와 이름, 태그라인이 이미 그려진 완성 이미지다. `buildMetadata`에 `OG_DEFAULT_IMAGE`를 넘기면 url과 함께 치수도 나간다.

### 카드 안에 브랜드 표기는 하나다

위에는 로고 심볼이나 `#태그`, 가운데에는 제목, 아래에는 `chan9yu.dev`를 넣는다. 이미지 안에서 도메인이나 태그를 반복하지 않는다.

## frontmatter 검사

블로그의 `prebuild`가 `apps/blog/scripts/validate-seo.mjs`를 돌린다. 위반이 하나라도 있으면 빌드가 멈춘다.

| 항목        | 기준                                                                  |
| ----------- | --------------------------------------------------------------------- |
| title       | 필수, 60자 이하                                                       |
| description | 필수, 120자 이상 160자 이하                                           |
| slug        | 필수, 120자 이하, 영문 소문자와 숫자, 하이픈만 허용, 폴더 이름과 일치 |
| series 참조 | `contents/blog/series/{이름}.md`가 있고 title과 description 필수      |

`src/shared/types/frontmatter.ts`는 `date`와 선택 필드 `updated`에 ISO 날짜나 시각을 받는다. 한 글에서 태그가 중복되면 검증에 실패한다. 외부 글은 `apps/blog/scripts/sync-external-posts.mjs`가 모든 항목을 `ExternalPostSchema`로 검증한 뒤 저장한다.

`getAllPosts`는 글을 읽지 못하면 경고를 남기고 건너뛴다. `pnpm --filter @dev-blog/blog build:strict`에서는 `STRICT_FRONTMATTER=1`을 설정해 오류가 나면 빌드를 멈춘다. 배포용 `build:vercel`도 이 명령을 실행한다.

제목과 설명의 길이는 이 블로그의 편집 기준이다. 기준을 바꾸면 검사 스크립트와 이 문서, 두 저장소의 `CONTRIBUTING.md`, 글쓰기 스킬의 `frontmatter.md`, `docs/product/SPEC.md`와 `docs/release/SEO.md`를 함께 고친다.
