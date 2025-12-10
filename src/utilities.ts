// imports
import * as vscode from "vscode";
import { platform as osPlatform } from "os";
import { existsSync } from "fs";
// constants
export const appName = "coderadio";

// functions
/**
 * Searches for the vlc path according to the OS and overrides the default path with the "vlc_path" variable.
 * @returns The path of the vlc media player
 */
export function getMediaPlayer() {
  let vlcPath = "";
  if (osPlatform().startsWith("win")) {
    vlcPath = "C:\\Program Files\\VideoLAN\\VLC\\vlc.exe"; //win
  } else if (osPlatform().startsWith("darwin")) {
    vlcPath = "/Applications/VLC.app/Contents/MacOS/VLC"; //mac
  } else {
    // Check for VLC in common Linux locations
    const linuxPaths = [
      "/snap/bin/vlc",           // snap
      "/usr/bin/vlc",            // apt-get, yum
      "/usr/local/bin/vlc",      // manual install
      "/opt/vlc/bin/vlc"         // custom install
    ];
    
    vlcPath = linuxPaths.find(path => existsSync(path)) || "/usr/bin/vlc";
  }
  return vscode.workspace.getConfiguration(appName).get("vlc_path") || vlcPath;
}
