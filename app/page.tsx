import {
  Calculator,
  ClipboardList,
  BarChart3,
  Users,
  Database,
  FileText,
  ArrowRight,
  CheckCircle,
  DollarSign,
  TrendingUp,
  Zap,
  Shield,
  Star,
  ChevronRight,
} from 'lucide-react'

const NavBar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#2a2d35] bg-[#111318]/95 backdrop-blur-sm">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#22c55e] flex items-center justify-center">
          <DollarSign className="w-5 h-5 text-[#111318]" />
        </div>
        <span className="font-bold text-lg text-[#f9fafb]">ProfitTrack</span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        <a href="#how-it-works" className="text-sm text-[#6b7280] hover:text-[#f9fafb] transition-colors">How It Works</a>
        <a href="#pricing" className="text-sm text-[#6b7280] hover:text-[#f9fafb] transition-colors">Pricing</a>
        <a href="#" className="text-sm text-[#6b7280] hover:text-[#f9fafb] transition-colors">Login</a>
      </div>
      <div className="flex items-center gap-4">
        <a href="#cta" className="px-4 py-2 rounded-lg bg-[#22c55e] text-[#111318] font-semibold text-sm hover:bg-[#16a34a] transition-colors">
          Start Free
        </a>
      </div>
    </div>
  </nav>
)

const Hero = () => (
  <section className="pt-32 pb-20 px-6">
    <div className="max-w-4xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2a2d35] bg-[#1a1d24] mb-6">
        <Zap className="w-3.5 h-3.5 text-[#22c55e]" />
        <span className="text-xs text-[#6b7280]">Built for solo contractors</span>
      </div>
      <h1 className="text-5xl md:text-6xl font-extrabold text-[#f9fafb] leading-tight mb-6">
        Stop guessing.<br />
        <span className="text-[#22c55e]">Start profiting.</span>
      </h1>
      <p className="text-xl text-[#6b7280] mb-10 max-w-2xl mx-auto">
        Most contractors have no idea if they actually made money until tax season. ProfitTrack closes that gap — track estimates, log real costs, and see exactly what you earned on every job.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#cta" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#22c55e] text-[#111318] font-semibold text-base hover:bg-[#16a34a] transition-colors">
          Start Free Trial
          <ArrowRight className="w-4 h-4" />
        </a>
        <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#2a2d35] text-[#f9fafb] font-semibold text-base hover:bg-[#1a1d24] transition-colors">
          See How It Works
        </a>
      </div>
    </div>
  </section>
)

const ProblemSolution = () => (
  <section className="py-20 px-6 border-y border-[#2a2d35]">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="p-8 rounded-2xl border border-[#2a2d35] bg-[#1a1d24]/50">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#f59e0b]/10 mb-6">
            <TrendingUp className="w-6 h-6 text-[#f59e0b]" />
          </div>
          <h3 className="text-2xl font-bold text-[#f9fafb] mb-4">The Old Way</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-[#6b7280]">
              <span className="text-[#f59e0b] mt-1">✗</span>
              Spreadsheets that never add up right
            </li>
            <li className="flex items-start gap-3 text-[#6b7280]">
              <span className="text-[#f59e0b] mt-1">✗</span>
              Estimates based on gut feeling
            </li>
            <li className="flex items-start gap-3 text-[#6b7280]">
              <span className="text-[#f59e0b] mt-1">✗</span>
              Lost receipts and forgotten hours
            </li>
            <li className="flex items-start gap-3 text-[#6b7280]">
              <span className="text-[#f59e0b] mt-1">✗</span>
              No idea if you actually made money
            </li>
          </ul>
        </div>
        <div className="p-8 rounded-2xl border border-[#22c55e]/30 bg-[#22c55e]/5">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#22c55e]/10 mb-6">
            <DollarSign className="w-6 h-6 text-[#22c55e]" />
          </div>
          <h3 className="text-2xl font-bold text-[#f9fafb] mb-4">The ProfitTrack Way</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-[#f9fafb]">
              <CheckCircle className="w-5 h-5 text-[#22c55e] mt-0.5" />
              Built estimate builder with cost tracking
            </li>
            <li className="flex items-start gap-3 text-[#f9fafb]">
              <CheckCircle className="w-5 h-5 text-[#22c55e] mt-0.5" />
              Log every material, every hour, every job
            </li>
            <li className="flex items-start gap-3 text-[#f9fafb]">
              <CheckCircle className="w-5 h-5 text-[#22c55e] mt-0.5" />
              Real profit vs. estimate — right there
            </li>
            <li className="flex items-start gap-3 text-[#f9fafb]">
              <CheckCircle className="w-5 h-5 text-[#22c55e] mt-0.5" />
              Know your numbers on day one, not year end
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
)

const features = [
  { icon: Calculator, title: 'Estimate Builder', desc: 'Create professional estimates with line-item pricing. Hit the job with a real number.' },
  { icon: ClipboardList, title: 'Job Cost Logging', desc: 'Log materials, labor hours, and expenses as the job runs. No more guesswork at closeout.' },
  { icon: BarChart3, title: 'Profit Dashboard', desc: 'See real profit vs. estimate on every job. Know instantly if you made money.' },
  { icon: Users, title: 'Client History', desc: 'Full job history per client. Know their habits, their properties, their revenue.' },
  { icon: Database, title: 'Material Pricing DB', desc: 'Store and reuse material prices. Build estimates faster with real costs.' },
  { icon: FileText, title: 'PDF Export', desc: 'Export professional invoices and job summaries. Impress clients with clear documentation.' },
]

const Features = () => (
  <section className="py-20 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#f9fafb] mb-4">Everything you need to run profitable jobs</h2>
        <p className="text-lg text-[#6b7280] max-w-2xl mx-auto">From first estimate to final invoice — track every dollar, every hour, every job.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div key={i} className="p-6 rounded-xl border border-[#2a2d35] bg-[#1a1d24] hover:border-[#22c55e]/30 transition-colors">
            <f.icon className="w-8 h-8 text-[#22c55e] mb-4" />
            <h3 className="text-lg font-semibold text-[#f9fafb] mb-2">{f.title}</h3>
            <p className="text-sm text-[#6b7280]">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const steps = [
  { num: '01', title: 'Create Estimate', desc: 'Build a detailed estimate with materials, labor, and markup. Know your target profit before you start.' },
  { num: '02', title: 'Log Materials & Hours', desc: 'As the job runs, log every purchase and every hour. Stay on top of real costs in real time.' },
  { num: '03', title: 'Close the Job', desc: 'Mark the job complete. All costs are tallied. No more hunting for receipts after the fact.' },
  { num: '04', title: 'See Your Profit', desc: 'Compare estimate vs. actual. Know exactly what you made — and what to change next time.' },
]

const HowItWorks = () => (
  <section id="how-it-works" className="py-20 px-6 border-y border-[#2a2d35]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#f9fafb] mb-4">How it works</h2>
        <p className="text-lg text-[#6b7280]">Four steps from estimate to profit clarity.</p>
      </div>
      <div className="grid md:grid-cols-4 gap-8">
        {steps.map((s, i) => (
          <div key={i} className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl border border-[#22c55e] bg-[#22c55e]/10 text-[#22c55e] font-bold text-xl mb-4">
              {s.num}
            </div>
            <h3 className="text-lg font-semibold text-[#f9fafb] mb-2">{s.title}</h3>
            <p className="text-sm text-[#6b7280]">{s.desc}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-4">
        <div className="flex items-center gap-4">
          {steps.slice(0, 3).map((_, i) => (
            <ArrowRight key={i} className="w-5 h-5 text-[#6b7280]" />
          ))}
        </div>
      </div>
    </div>
  </section>
)

const stats = [
  { value: '12,000+', label: 'Contractors' },
  { value: '$2.4M+', label: 'Jobs Tracked' },
  { value: '98%', label: 'Profit Visibility' },
]

const StatsBar = () => (
  <section className="py-16 px-6 bg-[#1a1d24]">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-4xl font-extrabold text-[#22c55e] mb-1">{s.value}</div>
            <div className="text-[#6b7280]">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const testimonials = [
  {
    name: 'Mike Torres',
    role: 'Licensed Plumber',
    quote: 'I was losing money on jobs I thought were winners. ProfitTrack showed me my copper pipe margins were terrible. Fixed it in a month.',
    avatar: 'MT',
  },
  {
    name: 'Sarah Chen',
    role: 'Electrical Contractor',
    quote: 'The estimate builder alone is worth the price. I create better bids in half the time, and I actually know if they\'re profitable.',
    avatar: 'SC',
  },
  {
    name: 'Dave Kowalski',
    role: 'Landscaper',
    quote: 'Best decision I made for my one-man operation. Client history alone is a game-changer for repeat work.',
    avatar: 'DK',
  },
]

const Testimonials = () => (
  <section className="py-20 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#f9fafb] mb-4">Trusted by real contractors</h2>
        <p className="text-lg text-[#6b7280]">Solo tradespeople who got their numbers right.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div key={i} className="p-6 rounded-xl border border-[#2a2d35] bg-[#1a1d24]">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" />)}
            </div>
            <p className="text-[#f9fafb] mb-6 leading-relaxed">"{t.quote}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#22c55e]/10 flex items-center justify-center text-[#22c55e] font-semibold text-sm">
                {t.avatar}
              </div>
              <div>
                <div className="font-semibold text-[#f9fafb] text-sm">{t.name}</div>
                <div className="text-[#6b7280] text-xs">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const plans = [
  {
    name: 'Solo',
    price: '$15',
    period: '/mo',
    desc: 'For one-person shops getting started.',
    features: ['3 active projects', 'Basic profit reports', 'Estimate builder', 'Material pricing DB', 'PDF exports'],
    cta: 'Start Free',
    highlight: false,
  },
  {
    name: 'Crew',
    price: '$35',
    period: '/mo',
    desc: 'For contractors running small teams.',
    features: ['25 active projects', 'Team access (3 seats)', 'Export & reporting', 'All Solo features', 'Priority support'],
    cta: 'Start Free',
    highlight: true,
  },
  {
    name: 'Fleet',
    price: '$79',
    period: '/mo',
    desc: 'For growing operations that need more.',
    features: ['Unlimited projects', 'Unlimited team seats', 'API access', 'Custom reporting', 'Priority support'],
    cta: 'Get Fleet',
    highlight: false,
  },
]

const Pricing = () => (
  <section id="pricing" className="py-20 px-6 border-y border-[#2a2d35]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#f9fafb] mb-4">Simple pricing</h2>
        <p className="text-lg text-[#6b7280]">No hidden fees. Cancel anytime.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((p, i) => (
          <div key={i} className={`p-8 rounded-2xl border ${p.highlight ? 'border-[#22c55e] bg-[#22c55e]/5' : 'border-[#2a2d35] bg-[#1a1d24]'}`}>
            {p.highlight && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#22c55e] text-[#111318] text-xs font-semibold mb-4">
                <Shield className="w-3.5 h-3.5" /> Most Popular
              </div>
            )}
            <div className="mb-1 text-lg font-bold text-[#f9fafb]">{p.name}</div>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-extrabold text-[#f9fafb]">{p.price}</span>
              <span className="text-[#6b7280]">{p.period}</span>
            </div>
            <p className="text-sm text-[#6b7280] mb-6">{p.desc}</p>
            <ul className="space-y-2 mb-8">
              {p.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-sm text-[#f9fafb]">
                  <CheckCircle className="w-4 h-4 text-[#22c55e]" />
                  {f}
                </li>
              ))}
            </ul>
            <a href="#cta" className={`block text-center px-6 py-3 rounded-lg font-semibold text-sm transition-colors ${p.highlight ? 'bg-[#22c55e] text-[#111318] hover:bg-[#16a34a]' : 'border border-[#2a2d35] text-[#f9fafb] hover:bg-[#1a1d24]'}`}>
              {p.cta}
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const CTA = () => (
  <section id="cta" className="py-20 px-6">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-4xl font-bold text-[#f9fafb] mb-4">Stop leaving money on the table</h2>
      <p className="text-lg text-[#6b7280] mb-10">Join thousands of contractors who know exactly what they made — and what to do next.</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#22c55e] text-[#111318] font-bold text-base hover:bg-[#16a34a] transition-colors">
          Start Free — No Credit Card
          <ChevronRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  </section>
)

const Footer = () => (
  <footer className="py-12 px-6 border-t border-[#2a2d35]">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-[#22c55e] flex items-center justify-center">
          <DollarSign className="w-4 h-4 text-[#111318]" />
        </div>
        <span className="font-bold text-sm text-[#f9fafb]">ProfitTrack</span>
      </div>
      <div className="flex items-center gap-6">
        <a href="#" className="text-xs text-[#6b7280] hover:text-[#f9fafb]">Privacy</a>
        <a href="#" className="text-xs text-[#6b7280] hover:text-[#f9fafb]">Terms</a>
        <a href="#" className="text-xs text-[#6b7280] hover:text-[#f9fafb]">Contact</a>
      </div>
      <div className="text-xs text-[#6b7280]">© 2025 ProfitTrack. All rights reserved.</div>
    </div>
  </footer>
)

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111318]">
      <NavBar />
      <Hero />
      <ProblemSolution />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  )
}