# frontmatter 관례

필드 형식은 `contents/CONTRIBUTING.md`, 빌드를 멈추는 조건은 `.agents/rules/seo.md`와 `apps/blog/scripts/validate-seo.mjs`에서 확인한다. 작성 예시가 실제 발행 관례와 다르면 발행한 글을 따른다.

## 필드별 관례

- `title`에는 구현할 기능이나 문제를 담는다. 물음표와 시리즈 접두어는 `house-style.md`의 제목 규칙을 따른다
- `description`은 합니다체로 쓴다. 기술 글은 문제와 시도한 방법을, 회고는 겪은 일과 바꾼 점을 적는다. 시리즈 번호나 첫 문단을 반복하지 않고 기술 이름만 나열하지 않는다
- `date`에는 시각을 빼고 발행일을 `"yyyy-mm-dd"`처럼 따옴표로 감싼다
- `private`은 초안과 리뷰에서 `true`로 두고 저자가 발행을 승인하고 공개를 요청할 때만 `false`로 바꾼다
- `tags`는 중복 없이 다섯 개로 맞춘다. 시리즈 글은 공통 태그 셋 뒤에 소재 태그 둘을 적는다
- `thumbnail`에는 초안부터 `/posts/{slug}/images/thumbnail.png`를 적는다. 첫 이미지 프롬프트는 썸네일용으로 쓴다. 발행할 그림이 없으면 `null`로 바꾼다
- 새 시리즈는 `contents/blog/series/{슬러그}.md`에 title과 description을 적고 글과 함께 커밋한다. 기존 글을 앞 편으로 묶을 때는 series와 seriesOrder만 바꾼다. 다른 수정이 섞여 있으면 FINALIZE의 부분 스테이징 절차를 따른다

## 검증 체크리스트 (FINALIZE에서 실행)

1. 제목은 60자 이내인지, 설명은 120자에서 160자이고 첫 문단과 다른지 확인한다
2. slug가 120자 이내이고 폴더 이름과 같은지 확인한다. 시리즈 접두어와 슬러그도 대조한다. seriesOrder는 기존 최댓값에 1을 더한다. 새 시리즈면 소개 파일의 두 필드도 확인한다
3. 발행일과 썸네일 파일 유무, `private: true`를 확인한다
4. 문장을 고칠 때마다 저장소 루트에서 `pnpm --filter @dev-blog/blog validate:seo`를 돌린다. 이 명령은 `contents/blog/posts/`를 검사하므로 작업 폴더의 초안은 직접 대조한다
