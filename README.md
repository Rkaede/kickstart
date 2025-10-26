# Kickstart

Personal starter kit. Frontend only.

## Getting Started

```bash
npx degit rkaede/kickstart my-project
cd my-project
bun install
bun dev
```

## Testing

```bash
bun run test
```

```bash
bun run test:watch
```

## Stack
- Bun (package manager & testing)
- React Query
- Wouter
- AI SDK w/ OpenRouter
- Tailwind & DaisyUI


## Agent Rules
`AGENTS.md` is the source of truth. Both `CLAUDE.md` and `.cursor/rules` are symlinks to it.


## Project Structure

- `~/components/ui` - Pure UI components.
- `~/components/views` - Compound components & stateful components.
- `~/components/routes` - Routes & page layouts.


## todo
- improve AGENTS.md

