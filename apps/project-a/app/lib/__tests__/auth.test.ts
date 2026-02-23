import { validateUser } from "@/lib/auth";

describe("Authentication Logic", () => {
  it("returns user when credentials are valid", () => {
    const user = validateUser("admin", "admin123");

    expect(user).toBeDefined();
    expect(user?.username).toBe("admin");
  });

  it("returns undefined when credentials are invalid", () => {
    const user = validateUser("admin", "wrongpassword");

    expect(user).toBeUndefined();
  });

  it("returns undefined for unknown user", () => {
    const user = validateUser("unknown", "password123");

    expect(user).toBeUndefined();
  });
});
