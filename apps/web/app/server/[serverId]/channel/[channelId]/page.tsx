import { VoiceOverlay } from "../../../../../components/voice-overlay";

export default function ChannelPage({ params }: { params: { serverId: string; channelId: string } }) {
  return (
    <main className="grid min-h-[calc(100vh-60px)] grid-cols-[72px_240px_1fr]">
      <nav className="border-r border-zinc-800 p-2">S</nav>
      <aside className="border-r border-zinc-800 p-3">
        <p className="text-xs uppercase text-zinc-400">Text Channels</p>
        <p className="mt-2 rounded bg-zinc-800 p-2"># {params.channelId}</p>
      </aside>
      <section className="flex flex-col justify-between p-4">
        <div>
          <h2 className="text-xl font-semibold">Server {params.serverId}</h2>
          <div className="mt-4 space-y-2">
            <div className="max-w-lg rounded bg-zinc-800 p-3">Welcome to MyCord MVP 👋</div>
          </div>
        </div>
        <VoiceOverlay />
      </section>
    </main>
  );
}
