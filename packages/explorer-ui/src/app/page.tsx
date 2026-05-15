import { Activity, ShieldCheck, Clock } from "lucide-react";

export default function Explorer() {
  const feeds = [
    { pair: "XLM / USD", price: "$0.1142", updated: "12s ago", deviation: "+0.02%", nodes: 5 },
    { pair: "BTC / USD", price: "$65,241.00", updated: "15s ago", deviation: "-0.15%", nodes: 7 },
    { pair: "ETH / USD", price: "$3,492.10", updated: "8s ago", deviation: "+0.51%", nodes: 6 },
  ];

  return (
    <main>
      <header className="flex justify-between items-center mb-16 border-b border-gray-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <ShieldCheck className="text-blue-500 w-8 h-8" />
            Oracle Nexus
          </h1>
          <p className="text-gray-400 mt-2">Decentralized TWAP Price Feeds for Soroban DeFi.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-lg text-sm font-semibold border border-green-500/20">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span></span>
            Network Status: Live
          </div>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        {feeds.map((feed) => (
          <div key={feed.pair} className="bg-gray-900 border border-gray-800 p-6 rounded-2xl hover:border-blue-500/50 transition-colors">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-lg text-white">{feed.pair}</span>
              <span className={`text-sm font-semibold ${feed.deviation.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                {feed.deviation}
              </span>
            </div>
            <div className="text-4xl font-mono tracking-tight mb-6">{feed.price}</div>
            <div className="flex justify-between items-center text-sm text-gray-500 border-t border-gray-800 pt-4">
              <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> {feed.updated}</div>
              <div className="flex items-center gap-1"><Activity className="w-4 h-4" /> {feed.nodes} Nodes</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}