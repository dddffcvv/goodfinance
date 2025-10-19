// /lib/auth.js
import { promises as fs } from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const userFile = path.join(process.cwd(), "users", "users.json");

// Ensure file exists
async function ensureFile() {
  try {
    await fs.access(userFile);
  } catch {
    await fs.mkdir(path.dirname(userFile), { recursive: true });
    await fs.writeFile(userFile, "[]", "utf-8");
  }
}

export async function getUsers() {
  await ensureFile();
  const data = await fs.readFile(userFile, "utf-8");
  return JSON.parse(data);
}

export async function saveUsers(users) {
  await fs.writeFile(userFile, JSON.stringify(users, null, 2));
}

export async function registerUser(username, password) {
  const users = await getUsers();
  if (users.find((u) => u.username === username)) {
    throw new Error("Username already exists");
  }
  const hashed = await bcrypt.hash(password, 10);
  users.push({ username, password: hashed });
  await saveUsers(users);
}

export async function verifyUser(username, password) {
  const users = await getUsers();
  const user = users.find((u) => u.username === username);
  if (!user) return false;
  const match = await bcrypt.compare(password, user.password);
  return match ? user : null;
}
