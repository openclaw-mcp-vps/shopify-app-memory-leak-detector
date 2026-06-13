export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Shopify App Developers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find memory leaks in your Shopify app{' '}
          <span className="text-[#58a6ff]">before customers complain</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Continuously monitors your Shopify app for memory leaks, performance degradation, and resource spikes. Get real-time alerts and fix issues before they hurt your reviews.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Monitoring — $19/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">No credit card required for 7-day trial. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: '🔍', title: 'Leak Detection', desc: 'Pinpoints memory leaks across webhook handlers and API routes' },
          { icon: '⚡', title: 'Real-Time Alerts', desc: 'Instant notifications when memory or CPU spikes beyond thresholds' },
          { icon: '📊', title: 'Trend Analysis', desc: 'Historical charts reveal slow degradation before it becomes critical' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-sm text-[#8b949e]">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] mb-6">/month per app</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited memory snapshots',
              'Real-time leak alerts via email & Slack',
              'Webhook & API route monitoring',
              'Performance trend dashboards',
              '7-day free trial'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started Free
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it connect to my Shopify app?',
              a: 'You add a lightweight SDK snippet to your app. It reports memory and CPU metrics every 30 seconds via a secure webhook — no infrastructure changes needed.'
            },
            {
              q: 'What kinds of leaks can it detect?',
              a: 'It catches heap growth over time, unclosed database connections, event listener accumulation, and runaway background jobs — the most common culprits in Node.js Shopify apps.'
            },
            {
              q: 'Will it slow down my app?',
              a: 'No. The SDK adds less than 1ms overhead per request and runs metric collection asynchronously so your app performance is unaffected.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Shopify App Memory Leak Detector. Built for developers who ship quality.
      </footer>
    </main>
  )
}
