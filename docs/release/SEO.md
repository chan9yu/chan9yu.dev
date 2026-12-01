# 검색 유입 운영

## 발행 전 확인

글의 제목은 독자가 겪은 문제나 구현하려는 기능을 먼저 알린다. 설명에는 글에서 실제로 시도한 방법과 확인한 결과를 쓴다. 개발 과정에서 수치를 쟀다면 어떤 환경에서 무엇을 비교했는지 본문에서 밝힌다.

이 블로그는 글 제목을 60자 이내로 쓰고 설명을 120자에서 160자로 쓴다. 저장소에서 정한 편집 기준이다. 검색 엔진은 검색어에 따라 본문 일부를 설명으로 쓰기도 한다. 화면 너비에 따라 표시하는 길이도 달라진다. [구글의 설명문 안내](https://developers.google.com/search/docs/appearance/snippet)와 [네이버의 콘텐츠 마크업 안내](https://searchadvisor.naver.com/guide/markup-content)를 2026년 12월 21일에 확인했다.

- `pnpm --filter @dev-blog/blog validate:seo`로 제목과 설명, 글 주소와 시리즈 소개를 검사한다.
- `pnpm --filter @dev-blog/blog build:strict`로 빌드한 뒤 글의 제목과 본문 첫 화면, 공유 카드가 같은 내용을 설명하는지 확인한다. 제목에 같은 단어를 반복하지 않는다. [구글의 제목 작성 안내](https://developers.google.com/search/docs/appearance/title-link)
- 글에 적힌 발행일을 유지한다. 내용을 고쳐 실제 수정일을 기록할 때만 `updated`를 넣는다. [구글의 발행일 안내](https://developers.google.com/search/docs/appearance/publication-dates)
- 대표 이미지는 글의 내용을 보여 주는 그림을 고른다. 배포한 이미지 주소가 로그인 없이 열리는지 확인한다. [구글의 글 구조화 데이터 안내](https://developers.google.com/search/docs/appearance/structured-data/article)

## 배포 후 확인

홈과 글, 소개 페이지를 [리치 결과 테스트](https://search.google.com/test/rich-results)와 [Schema.org 검사기](https://validator.schema.org/)로 확인한다. 구글이 지원하는 검색 결과 유형과 JSON-LD 문법을 각각 검사한다. 검사를 통과해도 특정 모양으로 검색 결과가 나온다는 보장은 없다.

- 홈의 `WebSite`에는 [사이트 이름](https://developers.google.com/search/docs/appearance/site-names)과 대체 이름을 넣는다. 글의 `BlogPosting.author`와 [소개 페이지](https://developers.google.com/search/docs/appearance/structured-data/profile-page)의 `ProfilePage.mainEntity`가 같은 저자를 가리키는지 본다.
- `/sitemap.xml`과 `/rss`에 비공개 글이 없어야 한다. 사이트맵의 `lastmod`가 실제 글 날짜와 맞는지도 확인한다. [구글의 사이트맵 안내](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- Search Console의 URL 검사에서 구글이 선택한 대표 주소와 페이지의 `canonical`을 비교한다. 제목과 설명을 바꾼 뒤에는 검색 엔진이 다시 수집한 날짜도 확인한다.

위 지침과 검사 도구의 용도는 2026년 12월 21일에 확인했다. 페이지별 색인 정책은 [기능 명세](../product/SPEC.md)에 있다.

## 검색 엔진 등록

구글과 네이버는 등록이 끝났다. 다시 하지 않는다.

| 서비스                | 소유 확인 방법                                             | 제출한 것    |
| --------------------- | ---------------------------------------------------------- | ------------ |
| Google Search Console | 도메인 속성. DNS TXT 레코드                                | sitemap      |
| 네이버 서치어드바이저 | HTML 태그. `NEXT_PUBLIC_NAVER_SITE_VERIFICATION` 환경 변수 | sitemap, RSS |

빙과 다음에는 아직 등록하지 않았다.

네이버는 사이트맵과 RSS를 각각 다른 화면에서 받는다. 사이트맵과 RSS는 전체 URL을 넣고 웹 페이지 수집은 경로만 넣는다. 같은 콘솔인데 입력 규칙이 다르므로 제출 전에 입력창의 현재 값을 확인한다. 프로그램으로 값을 채우면 버튼이 활성화되지 않고, 자동등록 방지 확인 절차가 중간에 끼어든다.

### 소유 확인 태그

빌드할 때 `NEXT_PUBLIC_`로 시작하는 환경 변수에서 값을 읽는다. 값을 바꾸면 다시 배포한다. 값이 비어 있으면 소유 확인 태그를 만들지 않는다.

| 환경 변수                              | 필요한가                                                        |
| -------------------------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_NAVER_SITE_VERIFICATION`  | 필요하다. 서치어드바이저의 사이트 소유확인 HTML 태그 content 값 |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | 필요 없다. 구글은 DNS TXT 레코드로 확인돼 있다                  |

소유 확인 값은 배포한 HTML에서 누구나 볼 수 있다. 확인이 끝난 뒤에도 네이버 소유 확인 태그를 유지한다.

## 월 1회 점검

Search Console에서 페이지별 노출 수와 클릭 수, 검색어를 지난달과 비교한다. 특정 글의 노출이 줄었다면 먼저 색인 여부와 대표 주소를 확인한다. 노출은 꾸준한데 클릭이 줄었다면 실제 검색어와 제목, 설명, 본문에서 답하는 질문을 비교한다. 순위만 보고 글을 고치지 않는다.

사이트맵에 제출한 주소와 색인된 주소가 다르면 제외 사유를 확인한다. 일부러 색인을 막은 페이지는 [기능 명세](../product/SPEC.md)의 목록과 대조한다. 모바일 성능은 [릴리스 점검 절차](./RUNBOOK.md)에 따라 PageSpeed Insights에서 잰다.

### AI 검색

실제 개발 문제를 검색해 어떤 글이 출처로 표시되는지 기록한다. 구글의 생성형 검색에는 별도의 `llms.txt`나 전용 마크업이 필요하지 않다. 본문에 재현 조건과 코드, 해결 과정을 설명하고 관련 글로 연결한다. [구글 생성형 검색 안내](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)를 2026년 12월 21일에 확인했다.

현재 `robots.txt`는 AI 크롤러에도 같은 규칙을 적용한다. 검색용 크롤러와 학습용 크롤러의 접근 정책을 바꾸려면 각 서비스의 최신 안내를 먼저 확인한다.

## 다른 사이트에서 글을 소개할 때

다른 사이트에 같은 글을 실을 때는 원문 링크를 표시하고 대표 주소를 지정할 수 있으면 블로그 글의 주소를 쓴다. 커뮤니티에 공유할 때는 어떤 오류를 만났고 무엇을 시도했는지 함께 설명한다. 연재 글에서는 [링크 문구](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)만 읽어도 다음 편의 주제를 알 수 있게 쓴다. 이미 시리즈 이름이 보이면 각 편의 제목에서 같은 이름을 뺀다.
