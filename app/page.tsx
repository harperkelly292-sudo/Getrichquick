"use client"

import { useState, useEffect } from "react"
import { Copy } from "lucide-react"

export default function Home() {
  const [clicks, setClicks] = useState(0)
  const [copied, setCopied] = useState(false)
  const [mounted, setMounted] = useState(false)

  const CA = "3gbMApPhYdaQxxtKhzirVztAyMuWwYkoAQNRU8Dzpump"

  useEffect(() => {
    setMounted(true)
    // Load click count from localStorage
    const storedClicks = localStorage.getItem("richClicks")
    if (storedClicks) {
      setClicks(Number.parseInt(storedClicks))
    }
  }, [])

  const handleGetRichClick = () => {
    const newCount = clicks + 1
    setClicks(newCount)
    localStorage.setItem("richClicks", newCount.toString())

    // Add haptic feedback if available
    if (navigator.vibrate) {
      navigator.vibrate(50)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CA)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!mounted) return null

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* Logo/Brand */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center">
            <span className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-500 to-red-500 drop-shadow-2xl">
              $RICH
            </span>
          </div>
          <p className="text-lg md:text-xl text-yellow-400 font-bold tracking-widest">THE MEMECOIN</p>
        </div>

        {/* Tagline */}
        <div className="mb-12 text-center max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
            GET RICH <span className="text-red-500">QUICK</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-medium">
            Join the movement. Become part of crypto history. <br className="hidden sm:block" />
            <span className="text-yellow-400">Your fortune awaits.</span>
          </p>
        </div>

        {/* Main CTA Button */}
        <div className="mb-12 relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-red-500/50 rounded-full blur-2xl animate-pulse scale-125"></div>

          <button
            onClick={handleGetRichClick}
            className="relative px-12 py-8 md:px-16 md:py-12 bg-gradient-to-br from-red-500 to-red-700 hover:from-red-400 hover:to-red-600 text-white text-2xl md:text-4xl font-black rounded-full shadow-2xl hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-110 active:scale-95 border-4 border-red-300/50 hover:border-red-200 cursor-pointer"
          >
            GET RICH QUICK
          </button>
        </div>

        {/* Click Counter */}
        <div className="mb-12 bg-slate-800/80 backdrop-blur border border-red-500/30 rounded-2xl px-8 py-6 text-center">
          <p className="text-slate-400 text-sm md:text-base mb-2">TOTAL BELIEVERS</p>
          <p className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-400">
            {clicks.toLocaleString()}
          </p>
          <p className="text-slate-400 text-xs md:text-sm mt-2">people clicked to get rich</p>
        </div>

        {/* Contract Address Section */}
        <div className="w-full max-w-md bg-slate-800/60 backdrop-blur border border-slate-700/50 rounded-2xl p-6 mb-8">
          <p className="text-slate-400 text-sm font-semibold mb-3 text-center">CONTRACT ADDRESS</p>
          <div className="flex items-center gap-2">
            <code className="flex-1 bg-slate-900/80 px-4 py-3 rounded-lg text-yellow-400 font-mono text-sm overflow-x-auto truncate border border-slate-700">
              {CA}
            </code>
            <button
              onClick={copyToClipboard}
              className="flex-shrink-0 p-3 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-lg transition-colors border border-red-500/30 hover:border-red-500/60"
              title="Copy to clipboard"
            >
              <Copy size={20} />
            </button>
          </div>
          {copied && <p className="text-center text-green-400 text-xs mt-2">Copied!</p>}
        </div>

        {/* Info Cards */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/30 rounded-xl p-6 text-center hover:border-red-500/60 transition-colors">
            <div className="text-3xl mb-2">🚀</div>
            <p className="text-white font-bold text-lg">To The Moon</p>
            <p className="text-slate-300 text-sm mt-2">Infinite potential</p>
          </div>

          <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/30 rounded-xl p-6 text-center hover:border-yellow-500/60 transition-colors">
            <div className="text-3xl mb-2">⚡</div>
            <p className="text-white font-bold text-lg">Lightning Fast</p>
            <p className="text-slate-300 text-sm mt-2">No limits, no limits</p>
          </div>

          <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/30 rounded-xl p-6 text-center hover:border-red-500/60 transition-colors">
            <div className="text-3xl mb-2">💎</div>
            <p className="text-white font-bold text-lg">Pure Gains</p>
            <p className="text-slate-300 text-sm mt-2">Your time is now</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center py-6 text-slate-500 text-xs border-t border-slate-700/50">
        <p>$RICH • The People's Memecoin • 2025</p>
      </div>
    </main>
  )
}
