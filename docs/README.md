# 문서 안내

## 어디에 쓰나

| 쓰려는 것                                                                | 파일                                         |
| ------------------------------------------------------------------------ | -------------------------------------------- |
| 누구의 어떤 문제를 왜 푸는가. 무엇을 넣고 무엇을 넣지 않는가             | [product/PRD.md](product/PRD.md)             |
| 기능이 정확히 어떻게 동작하는가. 지난 기술 결정                          | [product/SPEC.md](product/SPEC.md)           |
| 검토한 뒤 제외한 기능과 이유                                             | [product/ROADMAP.md](product/ROADMAP.md)     |
| 색과 글자, 간격, 모션을 쓰는 법. 디자인 시스템과 프리미티브 목록         | [ui/DESIGN.md](ui/DESIGN.md)                 |
| 화면마다 무엇이 어떻게 놓이는가. 공통 컴포넌트와 접근성 요구             | [ui/DESIGN-SPEC.md](ui/DESIGN-SPEC.md)       |
| 브랜치를 어디서 따서 어디로 병합하고 어떻게 main에 올리는가. 커밋 메시지 | [release/BRANCHING.md](release/BRANCHING.md) |
| 어떻게 배포하고 깨졌을 때 무엇을 하는가. 환경 변수                       | [release/RUNBOOK.md](release/RUNBOOK.md)     |
| 코드 밖에서 검색 유입을 위해 무엇을 하는가                               | [release/SEO.md](release/SEO.md)             |
| 버전마다 무엇이 바뀌었는가                                               | [CHANGELOG.md](../CHANGELOG.md)              |

새 내용은 기존 문서에 먼저 쓴다.
<br />
문서가 길어져 찾기 어렵거나 읽는 사람이 달라지면 문서를 나누고 위 표에 추가한다.

같은 값은 한 곳에서만 관리한다.
<br />
화면 배치는 DESIGN-SPEC에 쓰고 기능 동작은 SPEC을 연결한다.
<br />
프리미티브 목록은 [디자인 시스템](ui/DESIGN.md#프리미티브-목록)에 둔다.
<br />
토큰 값은 [공용 토큰](../packages/ui/src/tokens/)과 [블로그 스타일](../apps/blog/src/shared/styles/tokens.css)에서 확인한다.
<br />
검색 엔진에 보낼 데이터를 만드는 코드는 [SEO 규칙](../.agents/rules/seo.md)을 따른다.

## docs 밖에 있는 정본

여기에 옮겨 적지 않고 가리킨다.

| 무엇                                       | 어디                                                                                   |
| ------------------------------------------ | -------------------------------------------------------------------------------------- |
| 글 본문과 이력 데이터                      | 글 저장소 `chan9yu/dev-blog-archive`. 이 저장소의 `contents/` 서브모듈이다             |
| 포트폴리오 화면과 디자인 시스템 그림       | 피그마 파일 https://www.figma.com/design/TpaywfXlvSuOKDGvIz67IT                        |
| 결정의 근거와 이력, 포트폴리오 범위와 미결 | 프로젝트 위키. 볼트 `chan9yu-dev`의 `projects/dev-blog/`이고 규약은 볼트 `SCHEMA.md`다 |

## 정해지지 않은 것을 채우지 않는다

값을 정하지 않았다면 먼저 묻고 초안에서 가정한 값에는 초안이라고 표시한다.

## 쓰는 법

- 반말 평서체로 쓴다. 루트 README와 CONTRIBUTING은 합니다체로 쓴다
- 가운뎃점과 화살표, 줄표, 이모지, 한자를 쓰지 않는다. 나열은 조사와 쉼표로 풀고 흐름은 문장으로 쓴다
- 다른 문서의 절은 번호 대신 이름으로 가리킨다
- 지금의 규칙과 값, 그 이유를 적는다. 작업 일지는 쓰지 않는다
- 기술 결정은 [기능 명세](product/SPEC.md#기술-결정)에, 검토한 뒤 제외한 기능은 [로드맵](product/ROADMAP.md)에 날짜와 함께 적는다. 포트폴리오 결정 이력은 위키에 둔다
- 외부 서비스 문서와 약관은 언제 확인했는지 적는다
- 규칙이 바뀌면 문서를 먼저 고치고 코드를 맞춘다
- 문서를 옮기면 경로를 적어 둔 곳을 훑는다

```bash
grep -rn "docs/" --include="*.md" README.md CONTRIBUTING.md AGENTS.md docs .agents .github
```
