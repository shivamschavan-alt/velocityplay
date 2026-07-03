export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center h-[80vh] px-6">
      <h1 className="text-6xl font-black mb-6">
        Launch Minecraft Servers
        <br />
        <span className="text-violet-500">In Seconds.</span>
      </h1>

      <p className="text-zinc-400 max-w-2xl text-xl mb-10">
        Modern Minecraft hosting with one click deployment, plugins,
        modpacks, backups and AI-powered optimization.
      </p>

      <div className="flex gap-5">
        <button className="bg-violet-600 hover:bg-violet-700 px-8 py-4 rounded-xl">
          Create Server
        </button>

        <button className="border border-zinc-700 hover:bg-zinc-800 px-8 py-4 rounded-xl">
          Learn More
        </button>
      </div>
    </section>
  );
}