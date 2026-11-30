import fs from "fs";
import os from "os";
import path from "path";
import { createCA, createCert } from "mkcert";

const dir = path.resolve(process.cwd(), "certs");
fs.mkdirSync(dir, { recursive: true });

const ips = Object.values(os.networkInterfaces())
  .flat()
  .filter((item) => item && item.family === "IPv4" && !item.internal)
  .map((item) => item.address);

const ca = await createCA({
  organization: "Patient category local CA",
  countryCode: "RU",
  state: "Moscow",
  locality: "Moscow",
  validity: 365,
});

const cert = await createCert({
  ca,
  domains: ["localhost", "127.0.0.1", ...ips],
  validity: 365,
});

fs.writeFileSync(path.join(dir, "ca.key"), ca.key);
fs.writeFileSync(path.join(dir, "ca.crt"), ca.cert);
fs.writeFileSync(path.join(dir, "cert.key"), cert.key);
fs.writeFileSync(path.join(dir, "cert.crt"), cert.cert);

console.log("Сертификаты созданы в папке certs для адресов:");
["localhost", "127.0.0.1", ...ips].forEach((address) => console.log(`  https://${address}:3000`));
