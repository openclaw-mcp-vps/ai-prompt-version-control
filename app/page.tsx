export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Git for AI Prompts
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Version Control &amp; A/B Testing<br />
          <span className="text-[#58a6ff]">for AI Prompts</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Branch, diff, and A/B test your prompts like code. Stop guessing which prompt performs better — measure it with real data across GPT-4, Claude, and Gemini.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start for $15/mo
          </a>
          <a
            href="#faq"
            className="inline-block border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
          </div>
          <div className="space-y-1 text-[#8b949e]">
            <p><span className="text-[#58a6ff]">$</span> promptvcs branch create feature/concise-tone</p>
            <p><span className="text-[#58a6ff]">$</span> promptvcs diff main..feature/concise-tone</p>
            <p className="text-green-400">+ You are a concise assistant. Answer in 2 sentences max.</p>
            <p className="text-red-400">- You are a helpful assistant. Please provide detailed answers.</p>
            <p><span className="text-[#58a6ff]">$</span> promptvcs ab-test --variants main,feature/concise-tone --runs 100</p>
            <p className="text-[#58a6ff]">✓ feature/concise-tone wins: +23% user satisfaction, -41% tokens</p>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["Branch & Merge", "Git-style prompt branching"],
            ["Visual Diffs", "Side-by-side prompt comparison"],
            ["A/B Testing", "Automated variant testing"],
            ["Analytics", "Token cost & quality metrics"]
          ].map(([title, desc]) => (
            <div key={title}>
              <p className="font-semibold text-white mb-1">{title}</p>
              <p className="text-xs text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">Everything you need to ship better prompts, faster.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] mb-8">/month per workspace</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited prompt repositories",
              "Unlimited branches & commits",
              "A/B testing up to 10k runs/mo",
              "GPT-4, Claude & Gemini integrations",
              "Visual diff & merge tools",
              "Team collaboration (up to 5 seats)",
              "Analytics dashboard",
              "Priority support"
            ].map(f => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-center transition-colors"
          >
            Get Started — $15/mo
          </a>
          <p className="text-xs text-[#8b949e] mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            [
              "How is this different from just saving prompts in a doc?",
              "PromptVCS gives you full version history, branching for experimentation, visual diffs to see exactly what changed, and automated A/B testing that measures real performance — not just storage."
            ],
            [
              "Which AI providers are supported?",
              "We integrate with OpenAI (GPT-3.5, GPT-4), Anthropic (Claude 3), and Google (Gemini Pro) out of the box. You bring your own API keys — we never store your credentials."
            ],
            [
              "Can my whole team use one workspace?",
              "Yes. Each Pro workspace includes up to 5 seats. Every team member can create branches, run tests, and review diffs collaboratively."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} PromptVCS. Built for prompt engineers.
      </footer>
    </main>
  )
}
