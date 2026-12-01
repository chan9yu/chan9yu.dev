# frontmatter 관례

필드 목록과 형식, 빌드를 멈추는 조건은 `contents/CONTRIBUTING.md`의 frontmatter 절에 있다. 이 문서는 발행한 글에서 본 작성 관례와 FINALIZE 단계의 체크리스트를 적는다. 관례가 CONTRIBUTING의 예시와 다르면 발행한 글을 따른다.

## 필드별 관례

- **title**은 60자 이내로 쓴다. 구현할 기능이나 글에서 다룬 문제를 제목에 담는다. RADIO 시리즈는 `[RADIO로 시스템 디자인하기 #3] 실시간 채팅 앱 설계하기`처럼 시리즈 이름과 번호를 앞에 붙인다. ‘AI 에이전트와 일하기’는 접두어를 쓰지 않는다. 물음표는 쓰지 않는다.
- **description**은 120자에서 160자로 쓴다. 이 블로그에서 정한 길이다. 기술 글에서는 실제로 만난 문제와 시도한 방법을, 회고에서는 겪은 일과 그 뒤에 바꾼 점을 적는다. 시리즈 번호를 반복하거나 기술 이름만 나열하지 않는다. 합니다체로 쓰고 본문 첫 문단을 그대로 옮기지 않는다. 검색 엔진은 검색어에 따라 본문 일부를 대신 보여 줄 수 있다.
- **date**: 발행일을 `"yyyy-mm-dd"`처럼 따옴표를 붙여 쓴다. 발행한 글이 모두 이 형태이고, 시간은 실제 발행 시각이 담기지 않아 쓰지 않는다.
- **private**: 초안과 리뷰 단계에서는 반드시 `true`. `false`는 사용자가 발행을 승인할 때만 바꾼다.
- **tags**: 다섯 개로 맞춘다. 시리즈 글은 앞 셋이 시리즈 공통 태그, 뒤 둘이 소재 태그다.
- **thumbnail**: 초안에서는 이미지 파일이 아직 없어도 `/posts/{slug}/images/thumbnail.png`를 미리 적고, 이미지 프롬프트 파일의 첫 장에 썸네일을 넣는다. 발행할 때 이미지가 없으면 `null`로 바꾼다.
- **series**: 시리즈를 새로 만들면 `contents/series/{시리즈 슬러그}.md`에 title과 description을 둔다. 이 파일이 없으면 `validate:seo`가 빌드를 막으니 글과 함께 커밋한다. 이미 발행한 글을 새 시리즈의 앞 편으로 묶을 때는 그 글의 series와 seriesOrder 두 줄만 바꾼다. 그 글에 커밋하지 않은 본문 수정이 섞여 있으면 두 줄만 따로 스테이징한다(`git update-index --cacheinfo`).

## 검증 체크리스트 (FINALIZE에서 실행)

- [ ] title 60자 이내
- [ ] description 120자 이상 160자 이하
- [ ] slug와 폴더 이름이 같은지
- [ ] 시리즈 글이면 series 슬러그가 기존 글과 정확히 같고 seriesOrder가 그 시리즈의 가장 큰 값에 1을 더한 값인지
- [ ] 새 시리즈면 `contents/series/{슬러그}.md`가 있고 title과 description이 채워졌는지
- [ ] title에 시리즈 접두어를 붙일지 그 시리즈의 결정을 따랐는지 (house-style.md 10절)
- [ ] 저장소 루트에서 `pnpm --filter @dev-blog/blog validate:seo`가 통과하는지. 문장을 고칠 때마다 돌린다
- [ ] `private: true` 상태로 넘기는지 (`false`는 사용자 승인 후)
- [ ] description이 본문 첫 문단과 겹치지 않는지
- [ ] date가 의도한 발행일인지
- [ ] thumbnail 이미지가 없으면 `null`로 바꿨는지
