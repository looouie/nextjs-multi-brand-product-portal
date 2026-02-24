import { MARKETS } from "@repo/constants";
import { notFound } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

// pre-build market page
export function generateStaticParams() {
  return MARKETS.map((market) => ({ market }));
}

type MarketLayoutProps = {
  children: React.ReactNode;
  params: { market: string };
};

export default async function MarketLayout({
  children,
  params,
}: MarketLayoutProps) {
  const { market } = await params;
  const loggedIn = await isAuthenticated();

  if (!MARKETS.includes(market as any)) {
    notFound();
  }

  async function logout() {
    "use server";

    const cookieStore = await cookies();
    cookieStore.delete("auth");

    redirect(`/${market}`);
  }

  return (
    <div>
      <nav className="flex justify-between p-4 border-b font-bold text-xl">
        <Link href={`/${market}/products`}>Home</Link>

        {loggedIn ? (
          <form action={logout}>
            <button className="text-red-600">Logout</button>
          </form>
        ) : (
          <Link href={`/${market}/login`} className="text-green-600">
            Login
          </Link>
        )}
      </nav>

      {children}
    </div>
  );
}
