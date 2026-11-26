import { mkdirSync, writeFileSync } from "node:fs";
// Second draft, same camera, kinder advice.
const LINE = "Kid, the degree can wait; the camera in your hands is already paying for dinner, so keep shooting.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
