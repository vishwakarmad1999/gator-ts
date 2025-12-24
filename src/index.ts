import { readConfig, setUser } from "./config.js";

setUser("divya.vishwakarma");
const cfg = readConfig();
console.log(cfg);
