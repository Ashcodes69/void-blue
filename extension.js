const vscode = require('vscode');

let dimDecoration;
let errorLineDecoration;
let warningLineDecoration;
let focusModeOn = false;

function activate(context) {
  const opacity = vscode.workspace.getConfiguration('voidBlue').get('dimOpacity', '0.2');

  // Everything outside the current block fades to near-invisible instead of
  // being hidden — keeps spatial context (you still know code is there)
  // without it competing for attention.
  dimDecoration = vscode.window.createTextEditorDecorationType({
    opacity: String(opacity)
  });

  // Solid full-width bars instead of squiggly underlines. A squiggle is a
  // thin wavy line you have to be looking directly at; a colored bar across
  // the whole line is a shape you catch in peripheral vision.
  errorLineDecoration = vscode.window.createTextEditorDecorationType({
    isWholeLine: true,
    backgroundColor: '#FF557766',
    borderStyle: 'solid',
    borderWidth: '0 0 0 4px',
    borderColor: '#FF5577',
    overviewRulerColor: '#FF5577',
    overviewRulerLane: vscode.OverviewRulerLane.Full
  });

  warningLineDecoration = vscode.window.createTextEditorDecorationType({
    isWholeLine: true,
    backgroundColor: '#D9EFFF33',
    borderStyle: 'solid',
    borderWidth: '0 0 0 4px',
    borderColor: '#D9EFFF',
    overviewRulerColor: '#D9EFFF',
    overviewRulerLane: vscode.OverviewRulerLane.Full
  });

  function currentBlockRanges(editor) {
    const doc = editor.document;
    const cursorLine = editor.selection.active.line;

    let start = cursorLine;
    while (start > 0 && doc.lineAt(start - 1).text.trim() !== '') start--;

    let end = cursorLine;
    while (end < doc.lineCount - 1 && doc.lineAt(end + 1).text.trim() !== '') end++;

    const ranges = [];
    if (start > 0) {
      ranges.push(new vscode.Range(0, 0, start, 0));
    }
    if (end < doc.lineCount - 1) {
      ranges.push(new vscode.Range(end + 1, 0, doc.lineCount, 0));
    }
    return ranges;
  }

  function updateFocus(editor) {
    if (!editor) return;
    if (!focusModeOn) {
      editor.setDecorations(dimDecoration, []);
      return;
    }
    editor.setDecorations(dimDecoration, currentBlockRanges(editor));
  }

  function updateDiagnostics(editor) {
    if (!editor) return;
    const diagnostics = vscode.languages.getDiagnostics(editor.document.uri);
    const errorRanges = [];
    const warningRanges = [];

    for (const d of diagnostics) {
      const range = new vscode.Range(d.range.start.line, 0, d.range.start.line, 0);
      if (d.severity === vscode.DiagnosticSeverity.Error) {
        errorRanges.push(range);
      } else if (d.severity === vscode.DiagnosticSeverity.Warning) {
        warningRanges.push(range);
      }
    }

    editor.setDecorations(errorLineDecoration, errorRanges);
    editor.setDecorations(warningLineDecoration, warningRanges);
  }

  context.subscriptions.push(
    vscode.commands.registerCommand('voidBlue.toggleFocusMode', () => {
      focusModeOn = !focusModeOn;
      const editor = vscode.window.activeTextEditor;
      updateFocus(editor);
      vscode.window.setStatusBarMessage(
        `Void Blue: Focus Mode ${focusModeOn ? 'ON' : 'OFF'}`,
        2000
      );
    })
  );

  vscode.window.onDidChangeTextEditorSelection(
    (e) => updateFocus(e.textEditor),
    null,
    context.subscriptions
  );

  vscode.window.onDidChangeActiveTextEditor(
    (editor) => {
      updateFocus(editor);
      updateDiagnostics(editor);
    },
    null,
    context.subscriptions
  );

  vscode.languages.onDidChangeDiagnostics(
    () => updateDiagnostics(vscode.window.activeTextEditor),
    null,
    context.subscriptions
  );

  if (vscode.window.activeTextEditor) {
    updateDiagnostics(vscode.window.activeTextEditor);
  }
}

function deactivate() {}

module.exports = { activate, deactivate };