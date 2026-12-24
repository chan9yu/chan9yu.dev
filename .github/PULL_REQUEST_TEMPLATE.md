## 변경 사항

<!-- 무엇을 왜 바꿨는지 목록으로 적는다 -->

-

## 관련 문서

<!-- 공개 API나 동작 규칙을 바꿨다면 같은 PR에서 고친 기준 문서를 연결한다 -->

-

## 검증

- [ ] `pnpm check`를 통과했다
- [ ] 개발 서버에서 바꾼 동작을 확인했다

UI를 바꿨다면 다음 항목도 확인한다.

- [ ] `pnpm test:e2e`를 통과했다
- [ ] 라이트와 다크 모드에서 확인했다
- [ ] 모바일 세로, 태블릿, PC 폭에서 배치를 확인했다
- [ ] 키보드만으로 조작할 수 있고 초점 표시가 보인다

## 병합 방법

[병합 규칙](https://github.com/chan9yu/chan9yu.dev/blob/develop/docs/release/BRANCHING.md#병합)에 따라 merge commit이나 rebase merge를 쓴다.
