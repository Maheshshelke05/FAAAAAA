import * as vscode from 'vscode';
import * as path from 'path';
const sound = require('sound-play');

let lastPlayTime = 0;

export function activate(context: vscode.ExtensionContext) {
    // Editor errors
    context.subscriptions.push(
        vscode.languages.onDidChangeDiagnostics((e) => {
            const hasError = e.uris.some(uri => {
                const diagnostics = vscode.languages.getDiagnostics(uri);
                return diagnostics.some(d => d.severity === vscode.DiagnosticSeverity.Error);
            });
            if (hasError) playSound(context.extensionPath);
        })
    );

    // Task failures (git push, npm, build, etc.)
    context.subscriptions.push(
        vscode.tasks.onDidEndTaskProcess((e) => {
            if (e.exitCode !== 0) {
                playSound(context.extensionPath);
            }
        })
    );
}

function playSound(extensionPath: string) {
    const now = Date.now();
    if (now - lastPlayTime < 5000) return;
    
    lastPlayTime = now;
    const soundPath = path.join(extensionPath, 'media', 'faaa.mp3');
    sound.play(soundPath);
}

export function deactivate() {}
