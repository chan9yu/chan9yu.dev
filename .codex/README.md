# .codex

Codex가 읽는 프로젝트 설정 폴더다.

| 무엇         | Codex가 읽는 곳                                                |
| ------------ | -------------------------------------------------------------- |
| MCP 서버     | `config.toml`. Claude Code 설정은 루트 `.mcp.json`에 둔다      |
| 서브에이전트 | `agents/`. `.agents/agents/` 원본을 `.toml`로 바꾼 생성물이다  |
| 스킬         | `.agents/skills/`. 원본을 바로 읽어서 여기에 복사본이 없다     |
| 룰           | `AGENTS.md`의 룰 목록을 보고 `.agents/rules/` 파일을 직접 연다 |

`config.toml`과 `.mcp.json`은 같은 서버 설정을 각각 Codex와 Claude Code 형식으로 둔다. 주소와 실행 명령을 바꿀 때 두 파일을 맞춘다. 인증은 각 클라이언트에서 처리하며 토큰이나 암호는 저장소 설정에 넣지 않는다.

`agents/` 안의 파일은 손으로 고치지 않는다. `.agents/`의 원본을 고치고 `pnpm harness:sync`를 돌린다.
