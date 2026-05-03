import Link from "next/link";
import {
  Upload,
  Search,
  FileText,
  Mail,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Target,
  BarChart3,
  Clock,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ─── Navbar ─── */}
      <nav className="sticky top-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Applly</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600 dark:text-gray-400">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#how-it-works" className="hover:text-foreground transition">How it works</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-foreground transition"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 rounded-full hover:from-brand-600 hover:to-brand-700 transition-all shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden pt-20 pb-32 px-6">
        {/* Background decorations */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-brand-400/20 via-brand-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-brand-300/15 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            AI-Powered Job Applications
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-slide-up">
            Apply Smarter,
            <br />
            <span className="bg-gradient-to-r from-brand-500 via-brand-400 to-brand-600 bg-clip-text text-transparent animate-gradient">
              Not Harder
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10 animate-slide-up stagger-2 opacity-0" style={{ animationFillMode: "forwards" }}>
            Upload your CV once. We find matching jobs, tailor your resume for
            each role, and draft personalized emails — you just click send.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-3 opacity-0" style={{ animationFillMode: "forwards" }}>
            <Link
              href="/signup"
              className="group flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 rounded-full hover:from-brand-600 hover:to-brand-700 transition-all shadow-xl shadow-brand-500/30 hover:shadow-brand-500/50"
            >
              Start for Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#how-it-works"
              className="px-8 py-4 text-base font-medium text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-800 rounded-full hover:bg-gray-50 dark:hover:bg-gray-900 transition"
            >
              See How It Works
            </a>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in stagger-4 opacity-0" style={{ animationFillMode: "forwards" }}>
            {[
              { value: "10x", label: "Faster Applications" },
              { value: "85%", label: "Match Accuracy" },
              { value: "Free", label: "To Start" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold bg-gradient-to-r from-brand-500 to-brand-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section id="features" className="py-24 px-6 bg-gray-50/50 dark:bg-gray-950/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Everything You Need to Land Your Dream Job
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              From parsing your CV to sending applications — we handle the tedious work so you can focus on what matters.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Upload,
                title: "Smart CV Parser",
                description: "Upload your PDF resume. We extract skills, experience, and keywords automatically — no AI cost.",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: Search,
                title: "Job Discovery",
                description: "Scrape Greenhouse job boards automatically. New jobs fetched daily and matched to your profile.",
                color: "from-brand-500 to-brand-600",
              },
              {
                icon: Target,
                title: "Precision Matching",
                description: "Our matching engine scores every job against your skills. See your fit percentage at a glance.",
                color: "from-emerald-500 to-teal-500",
              },
              {
                icon: FileText,
                title: "CV Tailoring",
                description: "AI generates job-specific resume versions. Highlight relevant skills, optimize for ATS systems.",
                color: "from-amber-500 to-orange-500",
              },
              {
                icon: Mail,
                title: "Email Drafts",
                description: "AI-generated personalized emails for each application. Review, edit, then send with one click.",
                color: "from-rose-500 to-pink-500",
              },
              {
                icon: BarChart3,
                title: "Application Tracker",
                description: "Track every application — draft, sent, replied, rejected. Never lose track of where you applied.",
                color: "from-violet-500 to-purple-500",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-brand-200 dark:hover:border-brand-800 transition-all hover:shadow-lg hover:shadow-brand-500/5 hover:-translate-y-1"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              How Applly Works
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              From upload to application in 5 simple steps
            </p>
          </div>

          <div className="space-y-12">
            {[
              {
                step: "01",
                icon: Upload,
                title: "Upload Your CV",
                description: "Drop your PDF resume. Our parser extracts your skills, experience, and key information automatically.",
              },
              {
                step: "02",
                icon: Search,
                title: "Discover Matching Jobs",
                description: "We scrape Greenhouse boards daily and rank jobs by how well they match your profile.",
              },
              {
                step: "03",
                icon: CheckCircle,
                title: "Select Your Target",
                description: "Browse matched jobs sorted by fit. Pick the ones that excite you.",
              },
              {
                step: "04",
                icon: FileText,
                title: "Tailored CV & Email",
                description: "AI generates a job-specific resume and personalized email draft. Review and edit before sending.",
              },
              {
                step: "05",
                icon: Mail,
                title: "You Click Send",
                description: "You always have final control. Review everything, then send with confidence.",
              },
            ].map((item, index) => (
              <div
                key={item.step}
                className={`flex gap-8 items-start ${index % 2 === 1 ? "flex-row-reverse text-right" : ""}`}
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/20">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <span className="text-sm font-mono text-brand-500 dark:text-brand-400 mb-1 block">
                    Step {item.step}
                  </span>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative p-12 rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-400/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-300/20 rounded-full blur-2xl" />

            <div className="relative">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-brand-200" />
                <span className="text-brand-200 text-sm font-medium">
                  Setup takes 2 minutes
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Apply Smarter?
              </h2>
              <p className="text-brand-200 text-lg mb-8 max-w-md mx-auto">
                Stop wasting hours on manual applications. Upload your CV and start matching with jobs today.
              </p>
              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-700 font-semibold rounded-full hover:bg-brand-50 transition-all shadow-xl"
              >
                Get Started — It&apos;s Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-gray-100 dark:border-gray-800 py-8 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="text-sm font-semibold">Applly</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Shield className="w-4 h-4" />
            <span>Your data stays private. We never auto-send without your approval.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
