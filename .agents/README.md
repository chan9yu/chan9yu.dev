# .agents

`rules/`, `skills/`, `agents/`에 원본을 둔다.
<br />
`scripts/agents-sync.mjs`가 도구별 파일과 루트 `AGENTS.md`의 규칙 목록을 만든다.

## 원본과 생성물

원본과 `AGENTS.md`의 표식 밖만 직접 고친다.
<br />
원본을 고치면 생성기도 돌린다.
<br />
커밋할 때는 생성물을 함께 넣는다.

```bash
pnpm harness:sync    # 원본을 고친 뒤. 생성물을 맞춘다
pnpm harness:check   # 원본과 생성물이 같은지 본다. 커밋할 때 lefthook이 돌린다
```

`pnpm install`의 `prepare`도 생성기를 실행한다.
<br />
`.claude/settings.json`, `.codex/README.md`, `.codex/config.toml`, `.mcp.json`은 직접 관리한다.

## 공통 지침을 정하는 기준

이 저장소에서만 필요한 지침을 적는다.

- 공통 지침은 루트 `AGENTS.md`에 적고 개별 규칙에는 `paths`로 적용 범위를 지정한다
- lint와 포맷, 문서가 이미 정한 것은 다시 적지 않고 가리킨다
- 에이전트 전용 훅을 두지 않는다.
  <br />
  반드시 통과해야 하는 검사는 lefthook에 있다
- 스킬과 서브에이전트는 같은 설명을 두 번 하게 됐을 때 더한다

## 도구마다 읽는 것

|              | Claude Code                                         | Codex                                    |
| ------------ | --------------------------------------------------- | ---------------------------------------- |
| 진입 파일    | `CLAUDE.md`. `@AGENTS.md`로 `AGENTS.md`를 끌어온다  | `AGENTS.md`                              |
| 규칙         | `.claude/rules/*.md`를 `paths`에 맞춰 스스로 읽는다 | `AGENTS.md`의 규칙 목록을 보고 직접 연다 |
| 스킬         | `.claude/skills/<이름>/SKILL.md`                    | `.agents/skills/<이름>/SKILL.md`         |
| 서브에이전트 | `.claude/agents/*.md`                               | `.codex/agents/*.toml`                   |
| MCP 서버     | 루트 `.mcp.json`                                    | `.codex/config.toml`                     |

## 더하는 법

- 규칙. `.agents/rules/<이름>.md`를 만들고 프론트매터에 `description`과 `paths`를 적는다.
  <br />
  `description`이 `AGENTS.md` 규칙 목록의 한 줄이 된다
- 스킬. `.agents/skills/<이름>/SKILL.md`를 만들고 프론트매터에 `name`과 `description`을 적는다.
  <br />
  이름은 `dev-blog-`로 시작해 작업자가 가진 스킬과 겹치지 않게 한다
- 서브에이전트. `.agents/agents/<이름>.md`를 만들고 프론트매터에 `name`과 `description`을 적는다.
  <br />
  `tools`는 Claude Code만 읽는다.
  <br />
  파일 이름을 `name`과 같게 둔다
