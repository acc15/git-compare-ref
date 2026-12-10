const vscode = require('vscode');
const path = require('path');

// Compare the active file with its version at an arbitrary Git ref.
// Reuses the built-in git extension (toGitUri -> git: scheme + FS provider)
// and the public vscode.diff command, i.e. exactly the path Timeline uses.
exports.activate = (ctx) => ctx.subscriptions.push(
    vscode.commands.registerCommand('gitCompareRef.compare', async () => {
        const uri = vscode.window.activeTextEditor?.document.uri;
        if (uri?.scheme !== 'file') return;

        const git = (await vscode.extensions.getExtension('vscode.git').activate()).getAPI(1);
        const repo = git.repositories.find(r => uri.fsPath.startsWith(r.rootUri.fsPath + path.sep));
        if (!repo) return vscode.window.showErrorMessage('File is not inside an open Git repository');

        const head = repo.state.HEAD?.name;
        const qp = Object.assign(vscode.window.createQuickPick(), {
            items: (await repo.getRefs({}))
                .filter(r => r.name !== head)
                .map(r => ({ label: r.name, description: ['branch', 'remote', 'tag'][r.type] }))
                .sort((a, b) => a.label.localeCompare(b.label)),
            placeholder: "Branch, tag or commit — type any ref or pick from the list",
            matchOnDescription: true
        });
        const ref = await new Promise(resolve => {
            qp.onDidAccept(() => resolve(qp.selectedItems[0]?.label || qp.value.trim() || undefined));
            qp.onDidHide(() => resolve(undefined));
            qp.show();
        });
        qp.dispose();
        if (!ref) return;

        const rel = path.relative(repo.rootUri.fsPath, uri.fsPath);
        try { 
            await repo.getObjectDetails(ref, rel); 
        } catch { 
            return vscode.window.showWarningMessage(`Cannot read "${rel}" at "${ref}"`); 
        }

        const name = path.basename(uri.fsPath);
        await vscode.commands.executeCommand('vscode.diff',
            git.toGitUri(uri, ref), uri, `${name} (${ref}) ↔ ${name} (Working Tree)`);
    })
);
