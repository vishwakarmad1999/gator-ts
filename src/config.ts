import { readFileSync, writeFileSync } from "fs";
import { homedir } from "os";
import path from "path";

const fileName = ".gatorconfig.json";

export type Config = {
  dbUrl: string;
  currentUserName: string;
};

export function setUser(username: string) {
  const cfg = readConfig();
  cfg.currentUserName = username;
  writeConfig(cfg);
}

export function getConfigFilePath() {
  return path.join(homedir(), fileName);
}

export function writeConfig(cfg: Config) {
  writeFileSync(getConfigFilePath(), JSON.stringify(cfg));
}

export function readConfig(): Config {
  const data = readFileSync(getConfigFilePath(), {
    encoding: "utf-8",
  });
  return JSON.parse(String(data)) as Config;
}

// export function validateConfig(rawConfig: any): Config {}
