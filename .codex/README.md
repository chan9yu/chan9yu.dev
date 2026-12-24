# .codex

| 무엇         | Codex가 읽는 곳                                                |
| ------------ | -------------------------------------------------------------- |
| MCP 서버     | `config.toml`. Claude Code 설정은 루트 `.mcp.json`에 둔다      |
| 서브에이전트 | `agents/`. `.agents/agents/` 원본을 `.toml`로 바꾼 생성물이다  |
| 스킬         | `.agents/skills/`. Codex가 원본을 직접 읽는다                  |
| 룰           | `AGENTS.md`의 룰 목록을 보고 `.agents/rules/` 파일을 직접 연다 |

MCP 서버 주소나 실행 명령을 바꾸면 `config.toml`과 루트 `.mcp.json`을 각 도구 형식에 맞춰 함께 고친다.
<br />
인증은 각 클라이언트에서 처리하며 토큰이나 암호는 저장소 설정에 넣지 않는다.

`agents/`는 직접 편집하지 않는다.
<br />
`.agents/agents/`의 원본을 고치고 `pnpm harness:sync`를 돌린다.
