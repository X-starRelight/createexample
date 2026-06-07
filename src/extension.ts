import * as vscode from "vscode";
import { templates, type Template } from "./templates";

export function activate(context: vscode.ExtensionContext) {
  for (const tpl of templates) {
    const disposable = vscode.commands.registerCommand(tpl.commandId, () =>
      insertTemplate(tpl)
    );
    context.subscriptions.push(disposable);
  }
}

function insertTemplate(tpl: Template) {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showWarningMessage("No active editor to insert into.");
    return;
  }
  editor.edit((editBuilder) => {
    editBuilder.insert(editor.selection.active, tpl.body);
  });
}

export function deactivate() {}
