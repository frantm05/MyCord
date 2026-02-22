export default function LoginPage() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h2 className="mb-4 text-2xl font-semibold">Login</h2>
      <form className="space-y-3 rounded-xl border border-zinc-800 p-4">
        <input className="w-full rounded bg-zinc-800 p-2" placeholder="Email" type="email" />
        <input className="w-full rounded bg-zinc-800 p-2" placeholder="Password" type="password" />
        <button className="w-full rounded bg-blue-600 p-2">Sign In</button>
      </form>
    </main>
  );
}
