import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { 
  FileText, 
  CheckCircle2, 
  Calendar,
  Clock,
  Users,
  Shield,
  Award,
  PartyPopper
} from "lucide-react";

export function ContractAgreement() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [agreed, setAgreed] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const contractTerms = [
    {
      title: "Exchange Duration",
      description: "Both parties commit to a 4-week exchange period",
      icon: Calendar,
    },
    {
      title: "Session Commitment",
      description: "Minimum 2 sessions per week, 1 hour each",
      icon: Clock,
    },
    {
      title: "Mutual Respect",
      description: "Maintain professional and respectful communication",
      icon: Users,
    },
    {
      title: "Quality Teaching",
      description: "Both parties will provide their best effort in teaching",
      icon: Award,
    },
    {
      title: "Trust & Safety",
      description: "Follow SeekhoDo community guidelines and safety protocols",
      icon: Shield,
    },
  ];

  const handleSignContract = () => {
    setIsComplete(true);
    // Navigate to dashboard after 3 seconds
    setTimeout(() => {
      navigate("/dashboard");
    }, 3000);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center px-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1829] to-[#0a1420]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#14b8a6] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#10b981] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-12 max-w-lg w-full text-center relative z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#14b8a6] to-[#10b981] rounded-full flex items-center justify-center shadow-lg shadow-[#14b8a6]/50"
          >
            <PartyPopper className="w-12 h-12 text-white" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl mb-4 text-white"
            style={{ fontWeight: 700 }}
          >
            Contract Signed! 🎉
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 mb-8"
          >
            Your skill exchange with <span className="text-[#14b8a6]" style={{ fontWeight: 600 }}>Priya Sharma</span> is now official!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-[#14b8a6]/20 to-[#10b981]/20 border border-[#14b8a6]/30 rounded-2xl p-6 mb-8"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2 text-[#14b8a6]">
                <CheckCircle2 className="w-5 h-5" />
                <span style={{ fontWeight: 600 }}>Exchange Starting Soon</span>
              </div>
              <p className="text-sm text-gray-400">
                You'll receive a notification when Priya accepts the contract
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-sm text-gray-500"
          >
            Redirecting to dashboard...
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] px-6 py-12 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1829] to-[#0a1420]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#14b8a6] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#10b981] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-700" />
      
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#14b8a6]/20 to-[#10b981]/20 border border-[#14b8a6]/30 rounded-2xl mb-4">
              <FileText className="w-8 h-8 text-[#14b8a6]" />
            </div>
            <h1 className="text-3xl mb-3 text-white" style={{ fontWeight: 700 }}>
              Exchange Contract
            </h1>
            <p className="text-gray-400">
              Review and sign the agreement to start your exchange with{" "}
              <span className="text-[#14b8a6]" style={{ fontWeight: 600 }}>Priya Sharma</span>
            </p>
          </div>

          {/* Exchange Summary */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
            <h3 className="text-lg mb-4 text-white" style={{ fontWeight: 600 }}>
              Exchange Summary
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-[#14b8a6]/20 to-[#14b8a6]/10 border border-[#14b8a6]/30 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">You teach:</p>
                <p className="text-lg text-[#14b8a6]" style={{ fontWeight: 600 }}>Guitar</p>
              </div>
              <div className="bg-gradient-to-br from-[#10b981]/20 to-[#10b981]/10 border border-[#10b981]/30 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">You learn:</p>
                <p className="text-lg text-[#10b981]" style={{ fontWeight: 600 }}>Photography</p>
              </div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">Duration:</p>
                <p className="text-lg text-white" style={{ fontWeight: 600 }}>4 weeks</p>
              </div>
            </div>
          </div>

          {/* Contract Terms */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
            <h3 className="text-lg mb-6 text-white" style={{ fontWeight: 600 }}>
              Terms & Conditions
            </h3>
            <div className="space-y-4">
              {contractTerms.map((term, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#14b8a6]/30 transition-all"
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#14b8a6]/20 to-[#10b981]/20 flex items-center justify-center">
                      <term.icon className="w-5 h-5 text-[#14b8a6]" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white mb-1" style={{ fontWeight: 600 }}>
                      {term.title}
                    </h4>
                    <p className="text-sm text-gray-400">{term.description}</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-[#14b8a6] flex-shrink-0 mt-2" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Agreement Checkbox */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-5 h-5 mt-1 text-[#14b8a6] bg-white/5 border-white/20 rounded focus:ring-[#14b8a6] focus:ring-2"
              />
              <div className="flex-1">
                <p className="text-white group-hover:text-[#14b8a6] transition-colors">
                  I agree to the terms and conditions of this skill exchange
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  By signing this contract, you commit to completing the exchange with mutual respect and dedication.
                </p>
              </div>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex-1 px-6 py-4 border-2 border-white/20 text-gray-300 rounded-xl hover:border-[#14b8a6] hover:text-white transition-all"
            >
              Go Back
            </button>
            <motion.button
              whileHover={{ scale: agreed ? 1.02 : 1 }}
              whileTap={{ scale: agreed ? 0.98 : 1 }}
              onClick={handleSignContract}
              disabled={!agreed}
              className={`
                flex-1 px-6 py-4 rounded-xl transition-all flex items-center justify-center gap-2
                ${agreed
                  ? 'bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50'
                  : 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/10'
                }
              `}
            >
              <FileText className="w-5 h-5" />
              Sign Contract
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
