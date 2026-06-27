import Dashboard from "@/app/dashboard";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-gradient-to-b from-zinc-50 to-zinc-100 px-4 py-16 dark:from-zinc-950 dark:to-black">
      <main className="flex w-full max-w-xl flex-col gap-10">
        <header className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Vibe Hosting
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Next.js + Postgres starter
          </p>
        </header>
        <Dashboard />
      </main>
    </div>
  );
}
