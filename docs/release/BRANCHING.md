# 브랜치와 커밋, 릴리스

에이전트가 커밋과 푸시, 버전 변경 전에 지킬 규칙은 루트 `AGENTS.md`에 있다.

## 브랜치

통합 브랜치는 `develop`이다. `main`은 프로덕션 릴리스 전용이라 직접 커밋하지 않는다. `main`에 병합하면 Vercel이 프로덕션에 배포한다.

```
main                프로덕션 릴리스
develop             통합. 모든 작업 PR의 base
feature/{슬러그}    작업 단위 브랜치
```

- 브랜치 이름은 `feature/search-modal`처럼 영문 케밥 케이스로 짓는다. 고치는 일이면 `fix/{슬러그}`를 쓴다
- 한 브랜치에는 한 가지 일만 담는다
- 최신 `origin/develop`에서 작업 브랜치를 만든다
- 작업이 끝나면 `develop`으로 PR을 연다. 병합한 뒤 로컬 브랜치를 지운다

## 커밋 메시지

```
<타입>: <제목>

- 무엇을 왜 바꿨는지
```

커밋 제목은 `feat: 검색 모달에 키보드 순환 이동 추가`처럼 쓴다. Lefthook이 `scripts/commit-template.txt`에서 양식을 읽어 채운다.

| 타입     | 용도                                 |
| -------- | ------------------------------------ |
| feat     | 새로운 기능                          |
| fix      | 버그 수정                            |
| docs     | 문서 변경                            |
| style    | 코드 서식 변경                       |
| refactor | 코드 리팩터링                        |
| perf     | 성능 개선                            |
| test     | 테스트 추가나 수정                   |
| chore    | 빌드와 설정, 의존성, 서브모듈 포인터 |

- 타입은 소문자 영문, 제목은 한국어로 50자 안에 쓴다
- `feat(search):`처럼 타입 뒤에 범위를 붙이지 않는다
- 본문에는 무엇을 왜 바꿨는지 쓴다
- 성격이 다른 변경(기능과 설정, 포맷)을 한 커밋에 섞지 않는다
- 한자를 쓰지 않는다

## 커밋 전 확인

Lefthook은 커밋할 파일에 따라 검사 명령을 고른다. 자바스크립트나 타입스크립트를 고치면 ESLint를 실행하고 Markdown 등 [포맷 검사 대상](../../lefthook.yaml)을 고치면 Prettier로 검사한다. 두 명령 모두 저장소 전체를 검사한다.

커밋 전에 하네스 원본과 복사본도 대조한다. 병합과 리베이스 중에는 커밋 전 검사를 건너뛴다. 푸시 전에는 타입을 검사한다.

## 병합

squash 병합을 쓰지 않는다. merge commit이나 rebase merge만 쓴다. `gh pr merge`에는 `--merge`나 `--rebase`를 붙인다.

squash로 병합하면 개별 커밋 이력이 사라져 `git log`와 `git blame`으로 변경 이유를 추적하기 어렵다. 다음 PR에서 같은 충돌을 다시 풀어야 할 수도 있다.

## main으로 올리기

`develop`에서 `main`으로 PR을 열기 전에 최신 `origin/main`을 `develop`에 병합해 충돌을 미리 해결한다.

```bash
git fetch origin main
git merge origin/main
git push origin develop
```

`gh pr create --base main --head develop`으로 PR을 연다. CI와 [릴리스 전 검증](RUNBOOK.md#릴리스-전-검증)을 통과하면 병합하고 주석이 있는 태그를 올린다.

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
