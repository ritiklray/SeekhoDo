import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Send } from "lucide-react";

export function ExchangeRequest() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [message, setMessage] = useState("");
  const [mySkill, setMySkill] = useState("Guitar");
  const [wantSkill, setWantSkill] = useState("Photography");
  const [duration, setDuration] = useState("4");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to contract agreement page
    navigate(`/contract/${userId}`);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] px-6 py-12 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1829] to-[#0a1420]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#14b8a6] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#10b981] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-700" />
      
      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-[#14b8a6] mb-6 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8">
            <h2 className="text-2xl mb-2 text-center text-white" style={{ fontWeight: 600 }}>
              Request Skill Exchange
            </h2>
            <p className="text-center text-gray-400 mb-8">
              with <span className="text-[#14b8a6]" style={{ fontWeight: 600 }}>Priya Sharma</span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* What you'll teach */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  I will teach
                </label>
                <select
                  value={mySkill}
                  onChange={(e) => setMySkill(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/20 transition-all"
                >
                  <option value="Guitar" className="bg-[#0d1829]">Guitar</option>
                  <option value="Python" className="bg-[#0d1829]">Python</option>
                  <option value="Cooking" className="bg-[#0d1829]">Cooking</option>
                </select>
              </div>

              {/* What you want to learn */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  I want to learn
                </label>
                <select
                  value={wantSkill}
                  onChange={(e) => setWantSkill(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#10b981] focus:outline-none focus:ring-2 focus:ring-[#10b981]/20 transition-all"
                >
                  <option value="Photography" className="bg-[#0d1829]">Photography</option>
                  <option value="Photoshop" className="bg-[#0d1829]">Photoshop</option>
                </select>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Exchange Duration (weeks)
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {["2", "4", "6", "8"].map((weeks) => (
                    <button
                      key={weeks}
                      type="button"
                      onClick={() => setDuration(weeks)}
                      className={`
                        py-3 rounded-xl border-2 transition-all
                        ${duration === weeks
                          ? 'border-[#14b8a6] bg-[#14b8a6]/20 text-[#14b8a6]'
                          : 'border-white/10 text-gray-400 hover:border-[#14b8a6]/50 hover:bg-white/5'
                        }
                      `}
                      style={{ fontWeight: duration === weeks ? 600 : 400 }}
                    >
                      {weeks}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/20 transition-all resize-none"
                  placeholder="Introduce yourself and explain what you'd like to learn and teach..."
                  required
                />
              </div>

              {/* Exchange Summary */}
              <div className="bg-gradient-to-br from-[#14b8a6]/20 to-[#10b981]/20 border border-[#14b8a6]/30 rounded-2xl p-6">
                <h3 className="mb-4 text-white" style={{ fontWeight: 600 }}>
                  Exchange Summary
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">You teach:</span>
                    <span className="text-[#14b8a6]" style={{ fontWeight: 600 }}>
                      {mySkill}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">You learn:</span>
                    <span className="text-[#10b981]" style={{ fontWeight: 600 }}>
                      {wantSkill}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Duration:</span>
                    <span className="text-white" style={{ fontWeight: 600 }}>{duration} weeks</span>
                  </div>
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white py-4 rounded-xl shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all flex items-center justify-center gap-2"
              >
                Send Request
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}