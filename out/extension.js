"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const path = require("path");
const sound = require('sound-play');
let lastPlayTime = 0;
function activate(context) {
    // Editor errors
    context.subscriptions.push(vscode.languages.onDidChangeDiagnostics((e) => {
        const hasError = e.uris.some(uri => {
            const diagnostics = vscode.languages.getDiagnostics(uri);
            return diagnostics.some(d => d.severity === vscode.DiagnosticSeverity.Error);
        });
        if (hasError)
            playSound(context.extensionPath);
    }));
    // Task failures (git push, npm, build, etc.)
    context.subscriptions.push(vscode.tasks.onDidEndTaskProcess((e) => {
        if (e.exitCode !== 0) {
            playSound(context.extensionPath);
        }
    }));
}
function playSound(extensionPath) {
    const now = Date.now();
    if (now - lastPlayTime < 5000)
        return;
    lastPlayTime = now;
    const soundPath = path.join(extensionPath, 'media', 'faaa.mp3');
    sound.play(soundPath);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map