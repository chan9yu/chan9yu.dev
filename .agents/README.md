# .agents

에이전트가 읽는 글의 원본을 둔다. 도구가 읽는 폴더에는 여기서 만든 복사본이 들어간다.

```
.agents/
  README.md              이 파일
  rules/                 룰. 원본
  skills/                스킬. 원본
  agents/                서브에이전트. 원본
  scripts/
    agents-sync.mjs      원본을 도구 자리로 복사하고 바꾸는 생성기
.claude/
  rules/                 생성. .agents/rules 복사본
  skills/                생성. .agents/skills 복사본
  agents/                생성. .agents/agents 복사본
  settings.json          직접 고친다
.codex/
  agents/                생성. .agents/agents를 TOML로 바꾼 것
  README.md              직접 고친다. Codex가 무엇을 어디서 읽는지
AGENTS.md                늘 지킬 것. 룰 목록의 표식 사이만 생성
CLAUDE.md                @AGENTS.md 한 줄
apps/blog/AGENTS.md      next dev가 쓰고 고친다. Next.js 버전 안내
.mcp.json                MCP 서버. 직접 고친다
```

## 원본과 생성물

`.agents/` 아래와 `AGENTS.md`의 표식 밖만 손으로 고친다. 고친 뒤 생성기를 돌리고 생성물을 같은 커밋에 넣는다.

```bash
pnpm harness:sync    # 원본을 고친 뒤. 생성물을 맞춘다
pnpm harness:check   # 원본과 생성물이 같은지 본다. 커밋할 때 lefthook이 돌린다
```

`pnpm install`이 끝나면 생성기가 돈다. 생성물을 커밋해 두면 저장소를 받은 직후에도 도구가 룰과 스킬을 읽는다.

## 느슨하게 둔다

이 하네스는 저장소를 알아야만 할 수 있는 것만 담는다. 작업자가 따로 가진 룰과 스킬을 대신하지 않는다.

- 늘 실리는 것은 `AGENTS.md` 하나다. 룰에는 모두 `paths`를 적어 그 파일을 만질 때만 실리게 한다
- lint와 포맷, 문서가 이미 정한 것은 다시 적지 않고 가리킨다
- 훅을 두지 않는다. 반드시 통과해야 하는 검사는 lefthook에 있다
- 스킬과 서브에이전트는 같은 설명을 두 번 하게 됐을 때 더한다

## 도구마다 읽는 것

|              | Claude Code                                         | Codex                                        |
| ------------ | --------------------------------------------------- | -------------------------------------------- |
| 진입 파일    | `CLAUDE.md`. `@AGENTS.md`로 `AGENTS.md`를 끌어온다  | `AGENTS.md`                                  |
| 룰           | `.claude/rules/*.md`를 `paths`에 맞춰 스스로 읽는다 | 없다. `AGENTS.md`의 룰 목록을 보고 직접 연다 |
| 스킬         | `.claude/skills/<이름>/SKILL.md`                    | `.agents/skills/<이름>/SKILL.md`             |
| 서브에이전트 | `.claude/agents/*.md`                               | `.codex/agents/*.toml`                       |
| MCP 서버     | 루트 `.mcp.json`                                    | `.codex/config.toml`                         |

Codex에게 확실히 가는 것은 `AGENTS.md`에 적힌 글자뿐이다. 어느 도구에서나 지켜야 하는 것은 짧게 줄여 `AGENTS.md`에 적는다.

## 더하는 법

- 룰. `.agents/rules/<이름>.md`를 만들고 프론트매터에 `description`과 `paths`를 적는다. `description`이 `AGENTS.md` 룰 목록의 한 줄이 된다
- 스킬. `.agents/skills/<이름>/SKILL.md`를 만들고 프론트매터에 `name`과 `description`을 적는다. 이름은 `dev-blog-`로 시작해 작업자가 가진 스킬과 겹치지 않게 한다
- 서브에이전트. `.agents/agents/<이름>.md`를 만들고 프론트매터에 `name`과 `description`을 적는다. `tools`는 Claude Code만 읽는다. 파일 이름을 `name`과 같게 둔다
