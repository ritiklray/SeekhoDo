import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Sparkles, TrendingUp, Award } from "lucide-react";

export function ExperienceLevel() {
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState<string>("");

  const levels = [
    {
      id: "beginner",
      title: "Beginner",
      description: "Just starting out or learning the basics",
      icon: Sparkles,
      color: "#10b981",
    },
    {
      id: "advanced",
      title: "Advanced",
      description: "Comfortable with fundamentals, building expertise",
      icon: TrendingUp,
      color: "#14b8a6",
    },
    {
      id: "professional",
      title: "Professional",
      description: "Expert level, can teach and guide others",
      icon: Award,
      color: "#1e40af",
    },
  ];

  const handleContinue = () => {
    if (selectedLevel) {
      navigate("/ai-interview");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] px-6 py-12 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1829] to-[#0a1420]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#14b8a6] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#10b981] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-700" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-12">
            <div className="text-3xl mb-2 bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
              SeekhoDo
            </div>
            <h2 className="text-2xl mt-6 mb-2 text-white" style={{ fontWeight: 600 }}>
              Select Your Experience Level
            </h2>
            <p className="text-gray-400">Choose your level for: <span className="text-[#14b8a6]" style={{ fontWeight: 600 }}>Guitar</span></p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {levels.map((level, index) => (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedLevel(level.id)}
                whileHover={{ scale: 1.05 }}
                className={`
                  bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl rounded-3xl p-8 cursor-pointer transition-all border
                  ${selectedLevel === level.id 
                    ? 'border-[#14b8a6] shadow-2xl shadow-[#14b8a6]/30 scale-105' 
                    : 'border-white/10 hover:border-white/20 hover:shadow-xl'
                  }
                `}
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto bg-gradient-to-br`}
                  style={{ 
                    backgroundImage: `linear-gradient(to bottom right, ${level.color}40, ${level.color}20)` 
                  }}
                >
                  <level.icon className="w-8 h-8" style={{ color: level.color }} />
                </div>
                
                <h3 className="text-xl text-center mb-3 text-white" style={{ fontWeight: 600 }}>
                  {level.title}
                </h3>
                <p className="text-sm text-gray-400 text-center">
                  {level.description}
                </p>

                {selectedLevel === level.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="mt-6 w-6 h-6 bg-gradient-to-br from-[#14b8a6] to-[#10b981] rounded-full mx-auto flex items-center justify-center"
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.button
            onClick={handleContinue}
            disabled={!selectedLevel}
            whileHover={selectedLevel ? { scale: 1.02 } : {}}
            whileTap={selectedLevel ? { scale: 0.98 } : {}}
            className={`
              w-full max-w-md mx-auto block py-5 rounded-2xl shadow-lg transition-all text-lg
              ${selectedLevel 
                ? 'bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50' 
                : 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/10'
              }
            `}
            style={{ fontWeight: 600 }}
          >
            Start AI Verification
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
