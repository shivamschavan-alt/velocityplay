export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6 border-b border-zinc-800">
      <h1 className="text-2xl font-bold">
        Velocity<span className="text-violet-500">Play</span>
      </h1>

      <div className="flex gap-4">
        <button>Features</button>
        <button>Pricing</button>
        <button>Docs</button>

        <button className="bg-violet-600 px-5 py-2 rounded-lg">
          Sign In
        </button>
      </div>
    </nav>
  );
}