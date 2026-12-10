# Git Compare File with Any Ref

Compare the file you are editing with its version in **any Git ref** — a local or remote branch, a tag, a commit, or expressions like `HEAD~3`. One command, VS Code's native diff editor, no extra panels, no GitLens.

## Why

VS Code can compare your working tree with a branch in the Source Control Graph, but there is no single command to diff *the current file* against an arbitrary ref. Timeline only knows commits reachable from `HEAD`. GitLens can do it, but it is a large extension. This one is about 40 lines of code.

## Features

- Command Palette: **Git: Compare Active File with Ref...**
- Editor context menu: right-click → **Git: Compare Active File with Ref...**
- Lists local branches, remote branches and tags; you can also type any ref
- Hides the current branch from the list
- Uses the built-in Git extension and VS Code's native `git:` document provider: no temp files, no size limits, no shell interpolation
- The ref side is read-only, and the usual diff actions (copy, revert hunk) work

## Usage

1. Open a tracked file inside a Git repository.
2. Run **Git: Compare Active File with Ref...** from the Command Palette or the editor context menu.
3. Pick a branch or tag, or type a ref such as `origin/main`, `v1.2.0`, `HEAD~3` or a commit hash.
4. The diff opens as `<file> (<ref>) ↔ <file> (Working Tree)`.

## Requirements

- VS Code 1.90 or newer
- The built-in Git extension (`vscode.git`)

## Limitations

- The file must exist at the selected ref (renames are not detected).
- Untracked files can be compared only after they exist in some commit.

## License

MIT
