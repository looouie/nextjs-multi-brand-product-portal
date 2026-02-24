import { cookies } from "next/headers";
import { users } from "@repo/constants";

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return !!cookieStore.get("auth");
}

export function validateUser(username: string, password: string) {
  return users.find((u) => u.username === username && u.password === password);
}
