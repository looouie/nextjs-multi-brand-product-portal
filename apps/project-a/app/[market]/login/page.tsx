import { users } from "@repo/constants";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ market: string }>;
}) {
  const { market } = await params;
  async function login(formData: FormData) {
    // Marked as a Server Action so authentication logic runs securely
    // on the server and can access cookies() and redirect().
    "use server";

    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    const user = users.find(
      (u) => u.username === username && u.password === password,
    );

    if (!user) {
      return;
    }

    const cookieStore = await cookies();

    cookieStore.set("auth", username, {
      httpOnly: true,
      path: "/",
    });

    redirect(`/${market}/products`);
  }
  console.log(market);
  return (
    <div className="max-w-md mx-auto py-20">
      <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

      <form action={login} className="space-y-4">
        <input
          name="username"
          placeholder="Username"
          className="w-full border p-2 rounded"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-2 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
}
