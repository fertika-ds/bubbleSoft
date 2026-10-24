# AGENT GUIDELINES & EXECUTION RULES — WASHING WIZARD

## 1. File Modification Rules (STRICT)
- **NEVER** use Python scripts, `python3 -c`, `echo`, `cat`, or shell redirections to write, edit, or append code files.
- **ALWAYS** use native file tools (`write_to_file`, `replace_in_file`) for all code modifications.
- Keep original UI styling and design structure intact from the v0 prototype unless explicitly asked to modify layout.

## 2. Terminal Execution Rules
- Terminal commands are restricted ONLY to package installations (e.g., `npm install`, `pnpm add`) and dev server tasks (e.g., `npm run dev`).
- Do NOT run complex multi-line bash scripts or terminal file injections.
- Always check package manager preference (`pnpm` vs `npm`) before executing install commands.

## 3. Tech Stack & Integration Rules
- **Framework**: Next.js (App Router), TypeScript, Tailwind CSS, Shadcn UI.
- **Backend & Auth**: Supabase (`@supabase/supabase-js`).
- Always create client/server helpers cleanly in `/lib` or `/utils` using native file creation tools.
- Never modify environment variables in `.env.local` without explicit approval.

## 4. Error Recovery Strategy
- If a file read or write fails, do NOT attempt terminal hacks. Re-read the file using `read_file` and retry using `replace_in_file` or `write_to_file`.
- In case of TypeScript errors, resolve them by installing missing `@types/*` or creating proper type declarations.