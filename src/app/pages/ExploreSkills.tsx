import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { 
  Search, 
  Filter, 
  BadgeCheck, 
  MapPin,
  Home
} from "lucide-react";

export function ExploreSkills() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const users = [
    {
      id: 1,
      name: "Priya Sharma",
      location: "Mumbai, Andheri",
      skills: [
        { name: "Photography", level: "Professional", verified: true, confidence: 95 },
        { name: "Photoshop", level: "Advanced", verified: true, confidence: 88 },
      ],
      wants: ["Guitar", "Cooking"],
      trustScore: 92,
      exchanges: 18,
    },
    {
      id: 2,
      name: "Rahul Kumar",
      location: "Delhi, Connaught Place",
      skills: [
        { name: "Spanish", level: "Advanced", verified: true, confidence: 85 },
        { name: "Web Design", level: "Professional", verified: true, confidence: 90 },
      ],
      wants: ["Guitar", "Python"],
      trustScore: 88,
      exchanges: 12,
    },
    {
      id: 3,
      name: "Ananya Patel",
      location: "Bangalore, Koramangala",
      skills: [
        { name: "Yoga", level: "Professional", verified: true, confidence: 93 },
        { name: "Photography", level: "Advanced", verified: true, confidence: 87 },
      ],
      wants: ["Python", "Guitar"],
      trustScore: 96,
      exchanges: 24,
    },
    {
      id: 4,
      name: "Vikram Singh",
      location: "Pune, Viman Nagar",
      skills: [
        { name: "Digital Marketing", level: "Professional", verified: true, confidence: 91 },
        { name: "Content Writing", level: "Advanced", verified: false, confidence: 0 },
      ],
      wants: ["Photography", "Video Editing"],
      trustScore: 85,
      exchanges: 9,
    },
    {
      id: 5,
      name: "Sneha Reddy",
      location: "Hyderabad, Banjara Hills",
      skills: [
        { name: "Classical Dance", level: "Professional", verified: true, confidence: 98 },
        { name: "Music Theory", level: "Advanced", verified: true, confidence: 86 },
      ],
      wants: ["Web Design", "Spanish"],
      trustScore: 94,
      exchanges: 16,
    },
  ];

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.skills.some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLevel = selectedLevel === "all" || user.skills.some(s => s.level === selectedLevel);
    const matchesVerified = !verifiedOnly || user.skills.some(s => s.verified);
    return matchesSearch && matchesLevel && matchesVerified;
  });

  return (
    <div className="min-h-screen bg-[#0a0f1e] relative">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1829] to-[#0a1420] fixed" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#14b8a6] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse fixed" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#10b981] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-700 fixed" />
      
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-xl border-b border-white/10 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <Home className="w-5 h-5 text-gray-300" />
              </button>
              <div className="text-2xl bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
                SeekhoDo
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl mb-8 text-white" style={{ fontWeight: 700 }}>
            Explore Skills
          </h1>

          {/* Filters */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-6 mb-8">
            <div className="grid md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="md:col-span-2">
                <label className="block text-sm mb-2 text-gray-300">
                  Search
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by skill or name..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/20 transition-all"
                  />
                </div>
              </div>

              {/* Level Filter */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  <Filter className="w-4 h-4 inline mr-1" />
                  Level
                </label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/20 transition-all"
                >
                  <option value="all" className="bg-[#0d1829]">All Levels</option>
                  <option value="Beginner" className="bg-[#0d1829]">Beginner</option>
                  <option value="Advanced" className="bg-[#0d1829]">Advanced</option>
                  <option value="Professional" className="bg-[#0d1829]">Professional</option>
                </select>
              </div>

              {/* Verified Filter */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Verification
                </label>
                <label className="flex items-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-white/5 cursor-pointer hover:border-[#14b8a6] transition-all">
                  <input
                    type="checkbox"
                    checked={verifiedOnly}
                    onChange={(e) => setVerifiedOnly(e.target.checked)}
                    className="w-5 h-5 text-[#14b8a6] bg-white/5 border-white/20 rounded focus:ring-[#14b8a6]"
                  />
                  <span className="text-sm text-gray-300">Verified Only</span>
                </label>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="mb-4">
            <p className="text-gray-400">
              Showing {filteredUsers.length} {filteredUsers.length === 1 ? 'result' : 'results'}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {filteredUsers.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg p-6 hover:border-[#14b8a6] hover:shadow-2xl hover:shadow-[#14b8a6]/20 transition-all cursor-pointer"
                onClick={() => navigate(`/profile/${user.id}`)}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#14b8a6] to-[#10b981] flex items-center justify-center text-white text-2xl flex-shrink-0 shadow-lg shadow-[#14b8a6]/30" style={{ fontWeight: 600 }}>
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl mb-1 text-white" style={{ fontWeight: 600 }}>
                      {user.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                      <MapPin className="w-4 h-4" />
                      {user.location}
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-[#14b8a6]" style={{ fontWeight: 600 }}>
                        {user.trustScore}% Trust
                      </span>
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-400">
                        {user.exchanges} Exchanges
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-2">Can teach:</p>
                    <div className="space-y-2">
                      {user.skills.map((skill, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between bg-white/5 border border-white/10 rounded-lg p-2"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-white" style={{ fontWeight: 600 }}>
                              {skill.name}
                            </span>
                            {skill.verified && (
                              <BadgeCheck className="w-4 h-4 text-[#14b8a6]" />
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">{skill.level}</span>
                            {skill.verified && (
                              <span className="text-xs text-[#14b8a6]" style={{ fontWeight: 600 }}>
                                {skill.confidence}%
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 mb-2">Wants to learn:</p>
                    <div className="flex flex-wrap gap-2">
                      {user.wants.map((skill, i) => (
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
                    navigate(`/exchange-request/${user.id}`);
                  }}
                  className="w-full py-3 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-xl shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all"
                >
                  Request Exchange
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
