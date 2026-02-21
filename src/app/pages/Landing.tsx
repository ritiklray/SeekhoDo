import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Sparkles, BadgeCheck, TrendingUp, ArrowRight, Users, Shield, Brain, Zap, Star } from "lucide-react";
import { ImageWithFallback } from "../components/some/ImageWithFallback";

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0f1e] overflow-hidden relative">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1829] to-[#0a1420]" />

      {/* Glowing Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#14b8a6] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#10b981] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-700" />
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-[#1e40af] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000" />

      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3" />
            </pattern>
            <pattern id="dots" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1.5" fill="#14b8a6" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#14b8a6] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-16 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#14b8a6]/20 to-[#10b981]/20 border border-[#14b8a6]/30 backdrop-blur-sm mb-6"
            >
              <Zap className="w-4 h-4 text-[#14b8a6]" />
              <span className="text-sm text-[#14b8a6]">AI-Powered Skill Verification</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-white leading-tight" style={{ fontWeight: 700 }}>
              Learn a Skill.
              <br />
              <span className="bg-gradient-to-r from-[#14b8a6] via-[#10b981] to-[#14b8a6] bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Teach a Skill.
              </span>
            </h1>

            <div className="mt-8 mb-3">
              <div className="text-4xl md:text-5xl mb-2 bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
                SeekhoDo
              </div>
              <p className="text-xl md:text-2xl text-gray-400 italic">
                (Seekho bhi, Sikhao bhi.)
              </p>
            </div>

            <p className="text-lg text-gray-300 mb-8 max-w-xl leading-relaxed">
              Connect with peers, exchange knowledge, and grow together. Get AI-verified, build trust, and unlock endless learning opportunities.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-12">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/signup')}
                className="relative px-8 py-4 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-2xl shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all flex items-center justify-center gap-2 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#10b981] to-[#14b8a6] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10">Start Learning</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/signup')}
                className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-[#14b8a6]/30 text-white rounded-2xl hover:bg-white/10 hover:border-[#14b8a6]/50 transition-all flex items-center justify-center gap-2 group"
              >
                Start Teaching
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform text-[#14b8a6]" />
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
              {[
                { value: "10K+", label: "Active Users" },
                { value: "50K+", label: "Skills Exchanged" },
                { value: "98%", label: "Satisfaction" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <div className="text-2xl md:text-3xl text-[#14b8a6]" style={{ fontWeight: 700 }}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-10"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#14b8a6]/20 border border-white/10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1768796370577-c6e8b708b980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBsZWFybmluZyUyMHRlYWNoaW5nJTIwY29sbGFib3JhdGlvbiUyMHdvcmtzaG9wfGVufDF8fHx8MTc3MTU3MzI2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="People learning and teaching together"
                className="w-full h-auto object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#14b8a6]/20 via-transparent to-[#1e40af]/20" />

              {/* Glowing Border Effect */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-[#14b8a6] to-[#10b981] opacity-0 hover:opacity-20 transition-opacity" style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'exclude' }} />
            </div>

            {/* Floating Stats Cards on Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-gradient-to-br from-[#1e40af]/90 to-[#1e3a8a]/90 backdrop-blur-xl rounded-2xl shadow-xl shadow-[#1e40af]/30 p-4 border border-[#1e40af]/30"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#3b82f6] to-[#1e40af] rounded-full flex items-center justify-center shadow-lg shadow-[#1e40af]/50">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-blue-200">AI Verified</p>
                  <div className="flex gap-1 mt-1">
                    <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse" />
                    <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse delay-75" />
                    <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse delay-150" />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -top-6 -right-6 bg-gradient-to-br from-[#14b8a6]/90 to-[#10b981]/90 backdrop-blur-xl rounded-2xl shadow-xl shadow-[#14b8a6]/30 p-4 border border-[#14b8a6]/30"
            >
              <div className="flex items-center gap-3">
                <BadgeCheck className="w-12 h-12 text-white" />
                <div className="text-left">
                  <p className="text-sm text-white" style={{ fontWeight: 600 }}>10K+ Skills</p>
                  <p className="text-xs text-teal-200">Exchanged</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Rating Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="absolute bottom-8 right-8 bg-gradient-to-br from-[#10b981]/90 to-[#059669]/90 backdrop-blur-xl rounded-2xl shadow-xl shadow-[#10b981]/30 p-3 border border-[#10b981]/30"
            >
              <div className="flex gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-xs text-white">5.0 Rating</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative px-6 py-20 bg-gradient-to-b from-transparent to-[#0d1829]/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl text-white mb-4" style={{ fontWeight: 700 }}>
              How It Works
            </h2>
            <p className="text-gray-400 text-lg">Simple, fast, and trusted by thousands</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "Add Your Skill",
                description: "Share what you know or what you want to learn",
                color: "#14b8a6",
                gradient: "from-[#14b8a6] to-[#0d9488]",
              },
              {
                icon: Brain,
                title: "Take AI Interview",
                description: "Get verified at Beginner, Advanced, or Professional level",
                color: "#1e40af",
                gradient: "from-[#3b82f6] to-[#1e40af]",
              },
              {
                icon: Users,
                title: "Exchange & Grow",
                description: "Connect with others and build your skill network",
                color: "#10b981",
                gradient: "from-[#10b981] to-[#059669]",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all h-full relative overflow-hidden">
                  {/* Glowing effect on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />

                  {/* Step Number */}
                  <div className="absolute top-4 right-4 text-6xl opacity-10" style={{ fontWeight: 700 }}>
                    {index + 1}
                  </div>

                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br ${step.gradient} shadow-lg relative z-10`}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl mb-3 text-white relative z-10" style={{ fontWeight: 600 }}>
                    {step.title}
                  </h3>
                  <p className="text-gray-400 relative z-10">{step.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#14b8a6] to-transparent z-0" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust System Preview */}
      <section className="relative px-6 py-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl text-white mb-4" style={{ fontWeight: 700 }}>
            Built on Trust
          </h2>
          <p className="text-gray-400 text-lg">Secure, verified, and community-driven</p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              icon: BadgeCheck,
              title: "AI Verified",
              description: "Smart verification",
              color: "#1e40af",
              gradient: "from-[#3b82f6] to-[#1e40af]",
            },
            {
              icon: TrendingUp,
              title: "Confidence Score",
              description: "Track your growth",
              color: "#14b8a6",
              gradient: "from-[#14b8a6] to-[#0d9488]",
            },
            {
              icon: Shield,
              title: "Trust Ratings",
              description: "Community reviewed",
              color: "#10b981",
              gradient: "from-[#10b981] to-[#059669]",
            },
            {
              icon: Users,
              title: "Exchange Count",
              description: "Proven experience",
              color: "#14b8a6",
              gradient: "from-[#14b8a6] to-[#10b981]",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all text-center group relative overflow-hidden"
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />

              <div
                className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 bg-gradient-to-br ${item.gradient} shadow-lg`}
              >
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="mb-2 text-white" style={{ fontWeight: 600 }}>{item.title}</h4>
              <p className="text-sm text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative px-6 py-24 text-center overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#14b8a6] via-[#10b981] to-[#14b8a6] opacity-10" />
        <div className="absolute inset-0 backdrop-blur-sm" />

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="ctaGrid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#14b8a6" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ctaGrid)" />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-6xl text-white mb-6" style={{ fontWeight: 700 }}>
            Start Your Skill Journey{" "}
            <span className="bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent">
              Today
            </span>
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of learners and teachers. Exchange skills, build trust, and unlock your potential.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/signup')}
            className="px-12 py-5 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-2xl shadow-2xl shadow-[#14b8a6]/40 hover:shadow-[#14b8a6]/60 transition-all text-xl relative group overflow-hidden"
            style={{ fontWeight: 600 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#10b981] to-[#14b8a6] opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative z-10 flex items-center gap-2">
              Join SeekhoDo
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}
