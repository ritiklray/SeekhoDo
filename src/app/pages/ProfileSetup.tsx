import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Upload, X, Plus, ArrowRight } from "lucide-react";

export function ProfileSetup() {
  const navigate = useNavigate();
  const [bio, setBio] = useState("");
  const [skillsOffered, setSkillsOffered] = useState<string[]>([]);
  const [skillsWanted, setSkillsWanted] = useState<string[]>([]);
  const [newSkillOffered, setNewSkillOffered] = useState("");
  const [newSkillWanted, setNewSkillWanted] = useState("");

  const addSkillOffered = () => {
    if (newSkillOffered.trim()) {
      setSkillsOffered([...skillsOffered, newSkillOffered.trim()]);
      setNewSkillOffered("");
    }
  };

  const addSkillWanted = () => {
    if (newSkillWanted.trim()) {
      setSkillsWanted([...skillsWanted, newSkillWanted.trim()]);
      setNewSkillWanted("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/experience-level");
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
          <div className="text-center mb-8">
            <div className="text-3xl mb-2 bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
              SeekhoDo
            </div>
            <p className="text-gray-400">Set up your profile</p>
          </div>

          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8">
            <h2 className="text-2xl mb-8 text-center text-white" style={{ fontWeight: 600 }}>
              Tell Us About Yourself
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Profile Photo */}
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#14b8a6] to-[#10b981] flex items-center justify-center text-white cursor-pointer hover:shadow-xl hover:shadow-[#14b8a6]/30 transition-all">
                  <Upload className="w-10 h-10" />
                </div>
                <p className="text-sm text-gray-400 mt-3">Upload profile photo</p>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Short Bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/20 transition-all resize-none"
                  placeholder="Tell others about yourself, your interests, and what makes you unique..."
                />
              </div>

              {/* Skills Offered */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Skills You Can Teach
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newSkillOffered}
                    onChange={(e) => setNewSkillOffered(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkillOffered())}
                    className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/20 transition-all"
                    placeholder="e.g., Guitar, Python, Cooking"
                  />
                  <button
                    type="button"
                    onClick={addSkillOffered}
                    className="px-4 bg-[#14b8a6] text-white rounded-xl hover:bg-[#0f9d8e] transition-all"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillsOffered.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-[#14b8a6]/20 text-[#14b8a6] border border-[#14b8a6]/30 rounded-full text-sm flex items-center gap-2"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => setSkillsOffered(skillsOffered.filter((_, i) => i !== index))}
                        className="hover:bg-[#14b8a6]/30 rounded-full p-0.5"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills Wanted */}
              <div>
                <label className="block text-sm mb-2 text-gray-300">
                  Skills You Want to Learn
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newSkillWanted}
                    onChange={(e) => setNewSkillWanted(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkillWanted())}
                    className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-[#10b981] focus:outline-none focus:ring-2 focus:ring-[#10b981]/20 transition-all"
                    placeholder="e.g., Photography, Spanish, Yoga"
                  />
                  <button
                    type="button"
                    onClick={addSkillWanted}
                    className="px-4 bg-[#10b981] text-white rounded-xl hover:bg-[#059669] transition-all"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillsWanted.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30 rounded-full text-sm flex items-center gap-2"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => setSkillsWanted(skillsWanted.filter((_, i) => i !== index))}
                        className="hover:bg-[#10b981]/30 rounded-full p-0.5"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white py-4 rounded-xl shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all flex items-center justify-center gap-2"
              >
                Continue
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}