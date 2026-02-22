import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h2 className="text-3xl font-semibold">Private community chat, self-hosted.</h2>
      <p className="mt-3 text-zinc-400">Discord-like MVP with text, voice, files, and secure defaults.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Link href="/login" className="rounded-lg bg-blue-600 px-4 py-3 text-center">Login</Link>
        <Link href="/server/demo/channel/general" className="rounded-lg border border-zinc-700 px-4 py-3 text-center">Open Demo Server</Link>
      </div>
    </main>
  );
}
