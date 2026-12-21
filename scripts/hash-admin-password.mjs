// Prints the settings for the /admin login. Never commit the output.
//   PowerShell:  $env:ADMIN_PW = 'new password'; node scripts/hash-admin-password.mjs; Remove-Item Env:ADMIN_PW
//   Bash:        ADMIN_PW='new password' node scripts/hash-admin-password.mjs
// Put ADMIN_PASSWORD_HASH (base64 form) in .env and in the Azure App Service settings.
import argon2 from "argon2";
import { randomBytes } from "node:crypto";

const password = process.env.ADMIN_PW;
if (!password) {
  console.error("Set ADMIN_PW to the new password first.");
  process.exit(1);
}

const hash = await argon2.hash(password, {
  type: argon2.argon2id,
  memoryCost: 65536,
  timeCost: 3,
  parallelism: 4,
});

console.log(`ADMIN_PASSWORD_HASH=${Buffer.from(hash).toString("base64")}`);
if (process.argv.includes("--secret")) {
  console.log(`AUTH_SECRET=${randomBytes(32).toString("base64")}`);
}
