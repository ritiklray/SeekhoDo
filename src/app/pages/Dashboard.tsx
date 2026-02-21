import { motion } from "motion/react";
import { useNavigate } from "react-router";
import {
  Award,
  BadgeCheck,
  TrendingUp,
  Users,
  Search,
  ArrowRight,
  Clock,
  Sparkles,
  Bell,
  FileText
} from "lucide-react";

export function Dashboard() {
  const navigate = useNavigate();

  const mySkills = [
    { name: "Guitar", level: "Advanced", verified: true, confidence: 92 },
    { name: "Python", level: "Professional", verified: true, confidence: 88 },
    { name: "Cooking", level: "Beginner", verified: false, confidence: 0 },
  ];

  const pendingRequests = [
    {
      id: 1,
      from: "Vikram Singh",
      theyTeach: "Digital Marketing",
      theyWant: "Guitar",
      duration: "4 weeks",
      sentAt: "2 hours ago",
      message: "Hi! I'd love to learn guitar from you while teaching digital marketing...",
    },
    {
      id: 2,
      from: "Sneha Reddy",
      theyTeach: "Classical Dance",
      theyWant: "Python",
      duration: "6 weeks",
      sentAt: "1 day ago",
      message: "Looking forward to exchanging skills with you!",
    },
  ];

  const activeExchanges = [
    {
      id: 1,
      partner: "Priya Sharma",
      skill: "Photography",
      teaching: "Guitar",
      status: "In Progress",
      nextSession: "Tomorrow, 5 PM"
    },
  ];

  const recommendedMatches = [
    {
      id: 1,
      name: "Rahul Kumar",
      skills: ["Spanish", "Web Design"],
      wants: ["Guitar"],
      confidence: 85,
      verified: true,
      exchanges: 12,
    },
    {
      id: 2,
      name: "Ananya Patel",
      skills: ["Yoga", "Photography"],
      wants: ["Python"],
      confidence: 90,
      verified: true,
      exchanges: 24,
    },
  ];

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#14b8a6] rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#10b981] rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse delay-700" />
      </div>

      {/* Header */}
      <div className="bg-card/80 backdrop-blur-xl border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
              SeekhoDo
            </div>
            <button
              onClick={() => navigate("/explore")}
              className="px-6 py-2 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-xl shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              Explore Skills
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-0">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl mb-2 text-foreground" style={{ fontWeight: 700 }}>
            Welcome back, Arjun! 👋
          </h1>
          <p className="text-muted-foreground">Continue your skill journey</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: Award,
              label: "Trust Score",
              value: "94%",
              color: "#14b8a6",
            },
            {
              icon: BadgeCheck,
              label: "Verified Skills",
              value: "2/3",
              color: "#1e40af",
            },
            {
              icon: Users,
              label: "Total Exchanges",
              value: "8",
              color: "#10b981",
            },
            {
              icon: TrendingUp,
              label: "Skills Growing",
              value: "3",
              color: "#14b8a6",
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-lg hover:border-[#14b8a6]/40 transition-all"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundImage: `linear-gradient(to bottom right, ${stat.color}30, ${stat.color}15)` }}
              >
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <div className="text-3xl mb-1 text-foreground" style={{ fontWeight: 700 }}>
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* My Skills */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card border border-border rounded-2xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl text-foreground" style={{ fontWeight: 600 }}>
                My Skills
              </h2>
              <button className="text-sm text-[#14b8a6] hover:underline">
                Add Skill
              </button>
            </div>

            <div className="space-y-4">
              {mySkills.map((skill, index) => (
                <div
                  key={index}
                  className="border border-border rounded-xl p-4 hover:border-[#14b8a6]/50 hover:bg-muted/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-foreground" style={{ fontWeight: 600 }}>{skill.name}</h3>
                        {skill.verified && (
                          <BadgeCheck className="w-5 h-5 text-[#14b8a6]" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{skill.level}</p>
                    </div>
                    {skill.verified ? (
                      <div className="text-right">
                        <div className="text-xl text-[#14b8a6]" style={{ fontWeight: 700 }}>
                          {skill.confidence}%
                        </div>
                        <div className="text-xs text-muted-foreground">Confidence</div>
                      </div>
                    ) : (
                      <button className="px-4 py-2 bg-[#1e40af]/20 border border-[#1e40af]/30 text-[#60a5fa] rounded-lg text-sm hover:bg-[#1e40af]/30 transition-all">
                        Verify Now
                      </button>
                    )}
                  </div>
                  {skill.verified && (
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#14b8a6] to-[#10b981]"
                        style={{ width: `${skill.confidence}%` }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Active Exchanges */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card border border-border rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-xl mb-6 text-foreground" style={{ fontWeight: 600 }}>
              Active Exchanges
            </h2>

            {activeExchanges.length > 0 ? (
              <div className="space-y-4">
                {activeExchanges.map((exchange) => (
                  <div
                    key={exchange.id}
                    className="border-2 border-[#14b8a6]/30 rounded-xl p-4 bg-gradient-to-br from-[#14b8a6]/10 to-[#10b981]/10 cursor-pointer hover:shadow-lg hover:shadow-[#14b8a6]/20 hover:border-[#14b8a6]/60 transition-all"
                    onClick={() => navigate(`/exchange/${exchange.id}`)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="mb-1 text-foreground" style={{ fontWeight: 600 }}>
                          {exchange.partner}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Learning: <span className="text-[#14b8a6]">{exchange.skill}</span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Teaching: <span className="text-[#10b981]">{exchange.teaching}</span>
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-[#14b8a6] text-white rounded-full text-xs">
                        {exchange.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      Next: {exchange.nextSession}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No active exchanges yet</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Pending Requests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Bell className="w-6 h-6 text-[#14b8a6]" />
              <h2 className="text-xl text-foreground" style={{ fontWeight: 600 }}>
                Pending Requests
              </h2>
            </div>
            <button
              onClick={() => navigate("/requests")}
              className="text-sm text-[#14b8a6] hover:underline flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {pendingRequests.map((request) => (
              <div
                key={request.id}
                className="border border-border rounded-xl p-5 hover:border-[#14b8a6]/50 hover:bg-muted/50 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => navigate(`/request/${request.id}`)}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#14b8a6] to-[#10b981] flex items-center justify-center text-white text-xl" style={{ fontWeight: 600 }}>
                    {request.from.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-foreground" style={{ fontWeight: 600 }}>{request.from}</h3>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{request.duration}</span>
                      <span>•</span>
                      <span>{request.sentAt}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div>
                    <span className="text-xs text-muted-foreground">Can teach:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      <span className="px-3 py-1 bg-[#14b8a6]/20 border border-[#14b8a6]/30 text-[#14b8a6] rounded-full text-xs">
                        {request.theyTeach}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Wants to learn:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      <span className="px-3 py-1 bg-[#10b981]/20 border border-[#10b981]/30 text-[#10b981] rounded-full text-xs">
                        {request.theyWant}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/request/${request.id}`);
                  }}
                  className="w-full py-2 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-lg shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all"
                >
                  View Request
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recommended Matches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#14b8a6]" />
              <h2 className="text-xl text-foreground" style={{ fontWeight: 600 }}>
                Recommended For You
              </h2>
            </div>
            <button
              onClick={() => navigate("/explore")}
              className="text-sm text-[#14b8a6] hover:underline flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {recommendedMatches.map((match) => (
              <div
                key={match.id}
                className="border border-border rounded-xl p-5 hover:border-[#14b8a6]/50 hover:bg-muted/50 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => navigate(`/profile/${match.id}`)}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#14b8a6] to-[#10b981] flex items-center justify-center text-white text-xl" style={{ fontWeight: 600 }}>
                    {match.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-foreground" style={{ fontWeight: 600 }}>{match.name}</h3>
                      {match.verified && (
                        <BadgeCheck className="w-5 h-5 text-[#14b8a6]" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{match.exchanges} exchanges</span>
                      <span>•</span>
                      <span>{match.confidence}% trust</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div>
                    <span className="text-xs text-muted-foreground">Can teach:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {match.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-[#14b8a6]/20 border border-[#14b8a6]/30 text-[#14b8a6] rounded-full text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Wants to learn:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {match.wants.map((skill, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-[#10b981]/20 border border-[#10b981]/30 text-[#10b981] rounded-full text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/exchange-request/${match.id}`);
                  }}
                  className="w-full py-2 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-lg shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all"
                >
                  Request Exchange
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}