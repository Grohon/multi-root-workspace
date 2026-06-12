import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand(
      "multiRootWorkspace.addFolder",
      async (uri: vscode.Uri) => {
        if (!uri) {
          return;
        }

        const folders = vscode.workspace.workspaceFolders ?? [];

        const exists = folders.some(
          f => f.uri.fsPath === uri.fsPath
        );

        if (exists) {
          vscode.window.showInformationMessage(
            "Folder already exists in workspace."
          );
          return;
        }

        vscode.workspace.updateWorkspaceFolders(
          folders.length,
          0,
          {
            uri
          }
        );
      }
    )
  );

  context.subscriptions.push(
    vscode.commands.registerCommand(
      "multiRootWorkspace.removeFolder",
      async (uri: vscode.Uri) => {
        if (!uri) {
          return;
        }

        const folders = vscode.workspace.workspaceFolders ?? [];

        const index = folders.findIndex(
          f => f.uri.fsPath === uri.fsPath
        );

        if (index === -1) {
          vscode.window.showInformationMessage(
            "Folder is not a workspace root."
          );
          return;
        }

        const answer = await vscode.window.showWarningMessage(
          `Remove '${folders[index].name}' from workspace?`,
          { modal: true },
          "Remove"
        );

        if (answer !== "Remove") {
          return;
        }

        vscode.workspace.updateWorkspaceFolders(
          index,
          1
        );
      }
    )
  );
}

export function deactivate() {}