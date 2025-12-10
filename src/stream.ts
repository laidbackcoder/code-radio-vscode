// imports
import * as vscode from "vscode";
import { get as fetch } from "https";
import { updateSidebar } from "./UI";
import { startTerminal, stopTerminal } from "./terminal";

// functions
/**
 * Check the status of the internet connection.
 * @returns The internet connection status
 */
async function hasConnection() {
  const portal = "https://detectportal.firefox.com/success.txt";
  return new Promise<boolean>((resolve, reject) => {
    const req = fetch(portal, (res) => resolve(res.statusCode === 200));
    req.on("error", () => resolve(false));
  });
}

/**
 * Runs the radio.
 */
export async function playStream() {
  if (!(await hasConnection())) {
    vscode.window.showInformationMessage("Can't play, no internet connection.");
    return;
  }
  
  // Check if VLC is installed
  const { existsSync } = require("fs");
  const { getMediaPlayer } = require("./utilities");
  const vlcPath = getMediaPlayer();
  
  if (!existsSync(vlcPath)) {
    vscode.window.showErrorMessage(
      `VLC not found at: ${vlcPath}. Please install VLC or set the correct path in settings (coderadio.vlc_path).`
    );
    return;
  }
  
  updateSidebar("◼ Code Radio", "◼ Stop playing", "coderadio.stop");
  startTerminal();
}

/**
 * Stops the radio.
 */
export async function stopStream() {
  updateSidebar("▶ Code Radio", "▶ Start playing", "coderadio.play");
  stopTerminal();
}
