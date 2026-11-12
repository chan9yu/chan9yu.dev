# 브랜치와 커밋, 릴리스

브랜치를 어디서 따서 어디로 병합하는지, 커밋 메시지를 어떻게 쓰는지, main으로 어떻게 올리는지 적는다. 커밋과 푸시, 버전 번호에 대해 에이전트가 늘 지킬 것은 루트 `AGENTS.md`에 있다.

## 브랜치

통합 브랜치는 `develop`이다. `main`은 프로덕션 릴리스 전용이라 직접 커밋하지 않는다. `main`에 병합하면 Vercel이 프로덕션에 배포한다.

```
main                프로덕션 릴리스
develop             통합. 모든 작업 PR의 base
feature/{슬러그}    작업 단위 브랜치
```

- 브랜치 이름은 `feature/search-modal`처럼 영문 케밥 케이스로 짓는다. 고치는 일이면 `fix/{슬러그}`를 쓴다
- 한 브랜치에는 한 가지 일만 담는다
- 원격의 최신 `develop`에서 딴다. 뒤처진 로컬에서 따면 나중에 충돌이 쌓인다
- 작업이 끝나면 `develop`으로 PR을 연다. 병합한 뒤 로컬 브랜치를 지운다

## 커밋 메시지

```
<타입>: <제목>

- 무엇을 왜 바꿨는지
```

예: `feat: 검색 모달에 키보드 순환 이동 추가`. 틀은 `scripts/commit-template.txt`에 있고 lefthook이 커밋할 때 채운다.

| 타입     | 용도                                 |
| -------- | ------------------------------------ |
| feat     | 새로운 기능                          |
| fix      | 버그 수정                            |
| docs     | 문서 변경                            |
| style    | 코드 포맷팅                          |
| refactor | 코드 리팩터링                        |
| perf     | 성능 개선                            |
| test     | 테스트 추가나 수정                   |
| chore    | 빌드와 설정, 의존성, 서브모듈 포인터 |

- 타입은 소문자 영문, 제목은 한국어로 50자 안에 쓴다
- 괄호 표기(scope)를 쓰지 않는다. `feat(search):`는 1인 저장소에서 잡음이다
- 본문에는 어떻게보다 무엇을 왜 했는지를 쓴다. 어떻게는 diff에 있다
- 성격이 다른 변경(기능과 설정, 포맷)을 한 커밋에 섞지 않는다
- 한자를 쓰지 않는다. 원격에 올라간 커밋 메시지는 고치지 못한다

## 커밋 전 확인

lefthook이 커밋할 때 ESLint와 Prettier, 하네스 대조를, 푸시할 때 타입 검사를 돌린다. 검사는 바뀐 파일만이 아니라 저장소 전체를 본다.

한 파일에 스테이징된 변경과 스테이징되지 않은 변경이 함께 있으면(`git status --short`의 `MM`) 훅 처리 중 스테이징되지 않은 변경이 사라질 수 있다. 커밋 전에 정리하고, 커밋 뒤에는 `git status`로 의도한 것만 들어갔는지 본다.

## 병합

squash 병합을 쓰지 않는다. merge commit이나 rebase merge만 쓴다. `gh pr merge`에는 `--merge`나 `--rebase`를 붙인다.

squash로 합치면 `main`이 `develop`의 조상 관계를 잃어 다음 PR마다 충돌이 새로 생긴다. 커밋 단위 이력도 사라져 `git log`와 `git blame`으로 변경 의도를 쫓을 수 없다.

## main으로 올리기

`develop`에서 `main`으로 PR을 열기 전에 `main`을 먼저 흡수한다. 건너뛰면 PR 화면에서 충돌이 뜬다.

```bash
git fetch origin main
git merge origin/main
git push origin develop
```

릴리스 버전은 `apps/blog/package.json`의 `version`이고 사이트가 이 값을 읽어 보여 준다. 버전 번호와 `CHANGELOG.md`의 새 절, 태그 이름은 저장소를 운영하는 사람이 정한다. `v*.*.*` 태그를 올리면 `.github/workflows/release.yaml`이 `CHANGELOG.md`의 그 버전 절로 GitHub Release를 만든다.

## contents 서브모듈

`contents`는 글 저장소 `chan9yu/dev-blog-archive`를 가리키는 서브모듈이다. 글을 발행하면 글 저장소에 먼저 푸시하고, 이 저장소에서는 서브모듈 포인터만 커밋한다. 포인터가 원격에 없는 커밋을 가리키면 CI와 Vercel이 서브모듈을 받지 못한다.

## 하지 않는 것

- `git add -A`로 한꺼번에 스테이징하기. 파일 단위로 넣는다
- `.env`와 비밀값 파일 커밋하기
- `main`과 `develop`에 직접 커밋하기
- 충돌을 `--ours`로 한쪽만 보고 풀기. 양쪽의 뜻을 보고 푼다
- "WIP" 커밋을 그대로 병합하기
- 강제 푸시. 리베이스가 필요하면 `--force-with-lease`만 쓰고 기본 브랜치에는 쓰지 않는다
