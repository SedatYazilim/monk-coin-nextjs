import { Button } from "@/components/ui/button";
import { Copy, Check, Zap } from "lucide-react";
import { useState } from "react";

const CA_ADDRESS = ""; // Add CA here - users cannot edit
const PUMP_FUN_URL = "https://pump.fun"; // Update with your token URL

export default function Home() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    if (CA_ADDRESS) {
      navigator.clipboard.writeText(CA_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-700 via-blue-600 to-blue-800 text-white flex flex-col relative overflow-hidden">
      {/* Animated Forest/Nature Background */}
      <div className="fixed inset-0 -z-10 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-blue-600/5 to-blue-700/15"></div>
        {/* Forest silhouette effect */}
        <svg className="absolute bottom-0 w-full h-1/3" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="forestGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "rgba(59, 130, 246, 0.1)", stopOpacity: 0 }} />
              <stop offset="100%" style={{ stopColor: "rgba(29, 78, 137, 0.3)", stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path d="M 0 200 Q 150 100 300 200 T 600 200 T 900 200 T 1200 200 L 1200 400 L 0 400 Z" fill="url(#forestGradient)" />
          <path d="M 0 250 Q 200 150 400 250 T 800 250 T 1200 250 L 1200 400 L 0 400 Z" fill="rgba(30, 58, 138, 0.2)" />
        </svg>
        {/* Floating particles */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob"></div>
        <div className="absolute top-40 right-10 w-32 h-32 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob animation-delay-2000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-40 border-b border-blue-400/30 backdrop-blur-md sticky top-0">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/monk-meme.png" alt="$MONK" className="w-12 h-12 rounded-full shadow-lg border-2 border-blue-400" />
            <div>
              <span className="text-3xl font-black bg-gradient-to-r from-blue-200 to-blue-100 bg-clip-text text-transparent">$MONK</span>
              <p className="text-xs text-blue-200">Enlightened Memecoin</p>
            </div>
          </div>
          <div className="flex gap-6">
            <a href="https://x.com/Monkcoin_on_sol" target="_blank" rel="noopener noreferrer" className="hover:text-blue-200 transition font-semibold">
              X
            </a>
            <a href="https://t.me/+wOa3raoJLTI4MmNk" target="_blank" rel="noopener noreferrer" className="hover:text-blue-200 transition font-semibold">
              Telegram
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Hero Section */}
        <div className="max-w-2xl w-full text-center mb-16">
          {/* Hero Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <img
                src="/monk-meme.png"
                alt="$MONK Memecoin"
              className="w-56 h-56 object-cover rounded-2xl shadow-2xl border-4 border-blue-300 hover:scale-105 transition-transform duration-300"
            />
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-blue-300 rounded-2xl blur opacity-25 -z-10"></div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-6xl md:text-7xl font-black mb-4 bg-gradient-to-r from-blue-200 to-blue-100 bg-clip-text text-transparent">
            $MONK
          </h1>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-blue-100 mb-6 font-bold">
            The Enlightened Monk of Solana
          </p>

          {/* Description */}
          <p className="text-lg text-blue-200 max-w-xl mx-auto leading-relaxed mb-8">
            Join the spiritual journey to crypto enlightenment. $MONK brings wisdom, balance, and prosperity to the blockchain. Meditate on gains, achieve financial nirvana.
          </p>

          {/* CA Section - Read Only */}
          <div className="bg-blue-500/30 backdrop-blur border-2 border-blue-400 rounded-xl p-6 mb-8 shadow-xl">
            <p className="text-sm text-blue-200 mb-3 font-bold uppercase tracking-wider">Contract Address (CA)</p>
            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={CA_ADDRESS}
                readOnly
                placeholder="Coming soon..."
                className="flex-1 bg-blue-600/30 border border-blue-400 rounded px-4 py-3 text-white placeholder-blue-300 focus:outline-none font-mono text-sm font-bold cursor-not-allowed"
              />
              <Button
                onClick={copyToClipboard}
                disabled={!CA_ADDRESS}
                className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-3 rounded flex items-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed font-bold shadow-lg"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Buy Button */}
          <div className="mb-8">
            <a
              href={PUMP_FUN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 px-10 py-4 rounded-xl font-bold text-lg transition transform hover:scale-105 shadow-lg"
            >
              <Zap className="w-5 h-5" />
              Buy on Pump.fun
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="https://x.com/Monkcoin_on_sol"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-lg font-bold transition transform hover:scale-105 shadow-lg"
            >
              Follow on X
            </a>
            <a
              href="https://t.me/+wOa3raoJLTI4MmNk"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-lg font-bold transition transform hover:scale-105 shadow-lg"
            >
              Join Telegram
            </a>
          </div>
        </div>

        {/* Monk's Story Section */}
        <div className="max-w-3xl w-full">
          {/* Story Image */}
          <div className="mb-8 flex justify-center">
            <img
              src="/monks-story-meme.png"
              alt="Monk's Story"
              className="w-full max-w-md rounded-2xl shadow-2xl border-4 border-blue-300 hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="bg-gradient-to-r from-blue-500/30 to-blue-600/30 backdrop-blur border-2 border-blue-400/50 rounded-2xl p-8 md:p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-blue-200 to-blue-100 bg-clip-text text-transparent">
              Monk's Story
            </h2>

            <div className="space-y-6 text-lg text-blue-100 leading-relaxed">
              <p>
                Monk was just an ordinary monkey who jumped into the crypto world. But he wasn't like the others—he didn't dream of Lamborghinis.
              </p>

              <p>
                One day, the market crashed. While everyone panicked and sold their tokens, Monk calmly put on his red sweatshirt and wrote a message: <span className="text-yellow-300 font-bold">"Ape together, banana forever" 🍌</span>
              </p>

              <p>
                The community loved this simplicity. No empty promises, no exaggerated roadmaps. Just unity and fun.
              </p>

              <div className="pt-4 border-t border-blue-400/50">
                <p className="text-blue-200 italic">
                  This is the spirit of $MONK. A memecoin built on genuine community, wisdom, and the belief that together, we can achieve enlightenment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-blue-400/30 backdrop-blur-md py-8 text-center mt-16">
        <p className="text-blue-200 text-sm font-semibold mb-2">© 2025 $MONK Coin. All rights reserved.</p>
        <p className="text-blue-300 text-xs">Enlightenment through Solana | Join the Monkverse</p>
      </footer>
    </div>
  );
}

