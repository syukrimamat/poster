# Poster

Repo untuk kerja poster, dengan skill reka bentuk Claude Code.

## Kandungan

- `.claude/skills/` — 46 skill Feima Design / Open Design, disalin daripada
  [feimacode/open-design-agent-kit](https://github.com/feimacode/open-design-agent-kit)
  (`packages/cli/assets/claude-skills`). Lesen asal: `LICENSE-open-design-agent-kit`.

## Cara guna

Pilih repo ini semasa memulakan sesi Claude Code, dan skill dalam `.claude/skills/`
akan dimuatkan secara automatik. Untuk memasangnya di komputer sendiri:

```bash
cp -r .claude/skills/* ~/.claude/skills/
```

Skill ini memerlukan MCP server `feima-design` untuk alat reka bentuknya, contohnya:

```bash
claude mcp add feima-design -- npx -y @feimacode/open-design-agent-kit-mcp
```

## Channel

- [`channels/goldmap/`](channels/goldmap/): template poster ads GoldMap EA (XAUUSD, MT5)
