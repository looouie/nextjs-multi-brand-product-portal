import { isAuthenticated } from "@/lib/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function MarketLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const loggedIn = await isAuthenticated();

  async function logout() {
    "use server";

    const cookieStore = await cookies();
    cookieStore.delete("auth");

    redirect(`/products`);
  }

  return (
    <div>
      <nav className="flex justify-between p-4 border-b font-bold text-xl">
        <Link href={`/products`}>Home</Link>

        {loggedIn ? (
          <form action={logout}>
            <button className="text-red-600">Logout</button>
          </form>
        ) : (
          <Link href={`/login`} className="text-green-600">
            Login
          </Link>
        )}
      </nav>

      {children}
    </div>
  );
}
