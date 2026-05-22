import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/20 via-zinc-950 to-zinc-950" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjM0LCAxNzksIDgsIDAuMSkiLz48L3N2Zz4=')] opacity-30" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-7xl md:text-9xl font-black tracking-tight mb-6 text-glow">
            <span className="text-amber-500">FORT</span>NIGHT
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-8 max-w-2xl mx-auto">
            Command legendary armies. Rewrite ancient history. Conquer the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold text-lg rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-amber-600/30">
              Play Now
            </button>
            <button className="px-8 py-4 border-2 border-amber-600 text-amber-500 hover:bg-amber-600/10 font-bold text-lg rounded-lg transition-all">
              Watch Trailer
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-amber-500">
            Ancient Warfare Reborn
          </h2>
          <p className="text-zinc-400 text-center mb-16 max-w-2xl mx-auto text-lg">
            Experience the brutality and glory of ancient battles like never before
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "⚔️",
                title: "Epic Battles",
                description: "Lead thousands of warriors in massive real-time battles across historically accurate ancient battlefields."
              },
              {
                icon: "🏛️",
                title: "Build Empires",
                description: "Construct mighty fortresses, manage resources, and expand your dominion across the ancient world."
              },
              {
                icon: "👑",
                title: "Legendary Heroes",
                description: "Recruit and upgrade famous historical commanders with unique abilities and battle strategies."
              },
              {
                icon: "🗺️",
                title: "Strategic Campaigns",
                description: "Conquer territories through deep strategic gameplay in an expansive ancient world map."
              },
              {
                icon: "🛡️",
                title: "Alliance Warfare",
                description: "Form powerful alliances with other players or crush them in brutal PvP combat."
              },
              {
                icon: "🔥",
                title: "Siege Warfare",
                description: "Master the art of siege with catapults, battering rams, and siege towers."
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-8 hover:border-amber-600/50 transition-all card-glow group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-zinc-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factions Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-amber-500">
            Choose Your Civilization
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Rome",
                color: "from-red-900 to-red-950",
                bonus: "Superior Infantry",
                desc: "Disciplined legions with unmatched formation tactics"
              },
              {
                name: "Greece",
                color: "from-blue-900 to-blue-950",
                bonus: "Phalanx Mastery",
                desc: "Impenetrable spear formations and naval supremacy"
              },
              {
                name: "Egypt",
                color: "from-yellow-900 to-yellow-950",
                bonus: "Chariot Warfare",
                desc: "Swift chariots and mystical priest units"
              },
              {
                name: "Persia",
                color: "from-purple-900 to-purple-950",
                bonus: "Cavalry Power",
                desc: "Elite horsemen and vast archer armies"
              }
            ].map((faction) => (
              <div
                key={faction.name}
                className={`bg-gradient-to-br ${faction.color} rounded-xl p-6 border border-zinc-700 hover:border-amber-500 transition-all cursor-pointer group`}
              >
                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-amber-400 transition-colors">
                  {faction.name}
                </h3>
                <div className="text-amber-500 text-sm font-semibold mb-3">{faction.bonus}</div>
                <p className="text-zinc-300 text-sm">{faction.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-amber-950/30 via-zinc-900 to-amber-950/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "10M+", label: "Players Worldwide" },
              { value: "50+", label: "Historical Battles" },
              { value: "12", label: "Civilizations" },
              { value: "4.8", label: "App Store Rating" }
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl md:text-5xl font-black text-amber-500 mb-2">{stat.value}</div>
                <div className="text-zinc-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="text-amber-500">Conquer</span>?
          </h2>
          <p className="text-xl text-zinc-400 mb-8">
            Join millions of players in the ultimate ancient warfare experience
          </p>
          <button className="px-12 py-5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xl rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-amber-600/30">
            Start Your Campaign
          </button>
          <p className="text-zinc-500 mt-6 text-sm">Free to play • Available on iOS, Android & PC</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-black">
              <span className="text-amber-500">FORT</span>NIGHT
            </div>
            <div className="flex gap-6 text-zinc-400">
              <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Support</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Community</a>
            </div>
            <div className="text-zinc-500 text-sm">
              © 2024 Fortnight. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
