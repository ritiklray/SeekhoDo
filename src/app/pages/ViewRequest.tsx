import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { 
  ArrowLeft, 
  CheckCircle2, 
  X,
  Calendar,
  Clock,
  MessageCircle,
  User
} from "lucide-react";

export function ViewRequest() {
  const navigate = useNavigate();
  const { requestId } = useParams();
  const [showAcceptModal, setShowAcceptModal] = useState(false);

  // Mock request data
  const request = {
    id: requestId,
    from: "Vikram Singh",
    fromId: "4",
    theyTeach: "Digital Marketing",
    theyWant: "Guitar",
    duration: "4 weeks",
    sentAt: "2 hours ago",
    message: "Hi Arjun! I've been wanting to learn guitar for a while now and I noticed you're interested in digital marketing. I have 5 years of experience in SEO, social media marketing, and content strategy. I'd love to help you build your online presence while learning guitar from you. Looking forward to exchanging skills!",
    theirLevel: "Professional",
    trustScore: 85,
    exchanges: 9,
  };

  const handleAccept = () => {
    // Navigate to contract agreement
    navigate(`/contract/${request.fromId}`);
  };

  const handleDecline = () => {
    // Navigate back to dashboard
    navigate("/dashboard");
  };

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
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-gray-400 hover:text-[#14b8a6] mb-6 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>

          {/* Header */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#14b8a6] to-[#10b981] flex items-center justify-center text-white text-xl shadow-lg shadow-[#14b8a6]/30" style={{ fontWeight: 600 }}>
                  {request.from.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h1 className="text-2xl text-white mb-1" style={{ fontWeight: 700 }}>
                    {request.from}
                  </h1>
                  <div className="flex items-center gap-3 text-sm text-gray-400">
                    <span className="text-[#14b8a6]" style={{ fontWeight: 600 }}>
                      {request.trustScore}% Trust Score
                    </span>
                    <span>•</span>
                    <span>{request.exchanges} Exchanges</span>
                  </div>
                </div>
              </div>
              <span className="px-4 py-2 bg-[#14b8a6]/20 border border-[#14b8a6]/30 text-[#14b8a6] rounded-full text-sm">
                Pending
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-[#14b8a6]/20 to-[#14b8a6]/10 border border-[#14b8a6]/30 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">They can teach you:</p>
                <p className="text-lg text-[#14b8a6]" style={{ fontWeight: 600 }}>{request.theyTeach}</p>
                <p className="text-xs text-gray-500 mt-1">{request.theirLevel}</p>
              </div>
              <div className="bg-gradient-to-br from-[#10b981]/20 to-[#10b981]/10 border border-[#10b981]/30 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">They want to learn:</p>
                <p className="text-lg text-[#10b981]" style={{ fontWeight: 600 }}>{request.theyWant}</p>
              </div>
            </div>
          </div>

          {/* Exchange Details */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
            <h3 className="text-lg mb-4 text-white" style={{ fontWeight: 600 }}>
              Exchange Details
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <Calendar className="w-5 h-5 text-[#14b8a6]" />
                <div>
                  <p className="text-xs text-gray-400">Duration</p>
                  <p className="text-white" style={{ fontWeight: 600 }}>{request.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                <Clock className="w-5 h-5 text-[#14b8a6]" />
                <div>
                  <p className="text-xs text-gray-400">Received</p>
                  <p className="text-white" style={{ fontWeight: 600 }}>{request.sentAt}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="w-5 h-5 text-[#14b8a6]" />
              <h3 className="text-lg text-white" style={{ fontWeight: 600 }}>
                Message from {request.from.split(' ')[0]}
              </h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              {request.message}
            </p>
          </div>

          {/* Actions */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg mb-4 text-white" style={{ fontWeight: 600 }}>
              What would you like to do?
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAccept}
                className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-xl shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all"
              >
                <CheckCircle2 className="w-5 h-5" />
                Accept & Sign Contract
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDecline}
                className="flex items-center justify-center gap-2 px-6 py-4 border-2 border-white/20 text-gray-300 rounded-xl hover:border-red-500 hover:text-red-400 transition-all"
              >
                <X className="w-5 h-5" />
                Decline Request
              </motion.button>
            </div>
          </div>

          {/* Profile Link */}
          <div className="mt-4 text-center">
            <button
              onClick={() => navigate(`/profile/${request.fromId}`)}
              className="text-[#14b8a6] hover:underline text-sm flex items-center justify-center gap-2 mx-auto"
            >
              <User className="w-4 h-4" />
              View {request.from.split(' ')[0]}'s Full Profile
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
