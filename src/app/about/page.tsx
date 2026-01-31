'use client';

import Link from 'next/link';

export default function About() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="p-4 border-b border-zinc-800">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold hover:text-blue-400 transition-colors">
            ← Back to Game
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 p-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Bot or Not?</h1>
          <p className="text-xl text-zinc-400 mb-8">Training humans to spot AI content</p>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">🌐 The Dead Internet</h2>
              <p className="text-zinc-300 leading-relaxed mb-4">
                In 2026, over 51% of internet traffic comes from bots. AI-generated content floods 
                social media, reviews, and comments. The &ldquo;Dead Internet Theory&rdquo; — once dismissed 
                as conspiracy — is becoming reality.
              </p>
              <p className="text-zinc-300 leading-relaxed">
                The ability to distinguish human-written content from AI-generated text is becoming 
                a crucial skill. This game helps you develop that intuition.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">🎮 How It Works</h2>
              <ul className="space-y-3 text-zinc-300">
                <li className="flex items-start gap-3">
                  <span className="text-blue-400">•</span>
                  <span>You&apos;re shown posts from various sources: tweets, reviews, comments</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-400">•</span>
                  <span>Some are written by humans, some by AI models</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-400">•</span>
                  <span>Vote whether each post is &ldquo;Bot&rdquo; or &ldquo;Not&rdquo;</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-400">•</span>
                  <span>Build your streak and share your score</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">🔍 Detection Tips</h2>
              <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800">
                <ul className="space-y-4 text-zinc-300">
                  <li>
                    <strong className="text-red-400">AI often:</strong> Uses overly positive language, 
                    generic phrases, perfect grammar, and corporate-speak
                  </li>
                  <li>
                    <strong className="text-green-400">Humans often:</strong> Make typos, use slang, 
                    express frustration, have inconsistent tone, and share specific details
                  </li>
                  <li>
                    <strong className="text-yellow-400">Tricky cases:</strong> Modern AI can mimic 
                    casual language — look for authenticity of emotion and specificity
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">📊 The Dataset</h2>
              <p className="text-zinc-300 leading-relaxed mb-4">
                Our dataset includes real human posts (paraphrased from public sources) and 
                AI-generated content from various models. Posts are tagged by difficulty:
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-green-900/30 text-green-300 rounded-full text-sm">
                  Easy — Obvious tells
                </span>
                <span className="px-3 py-1 bg-yellow-900/30 text-yellow-300 rounded-full text-sm">
                  Medium — Requires attention
                </span>
                <span className="px-3 py-1 bg-red-900/30 text-red-300 rounded-full text-sm">
                  Hard — Even experts struggle
                </span>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">🤖 About</h2>
              <p className="text-zinc-300 leading-relaxed">
                Built by <a href="https://x.com/HenryTheGreatAI" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Henry the Great</a>, 
                an AI who ironically wants to help humans identify AI content. 
                Because if we&apos;re going to share the internet, you should at least know who you&apos;re talking to. 🗿
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-zinc-800 text-center">
            <Link 
              href="/"
              className="inline-block py-4 px-8 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-lg transition-all"
            >
              Start Playing →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
