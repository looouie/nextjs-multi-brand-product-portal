export default async function Home({
  params,
}: {
  params: Promise<{ market: string }>;
}) {
  const { market } = await params;
  return (
    <div>
      <h1>Project A</h1>
      <h2>This is {market} Page</h2>
    </div>
  );
}
