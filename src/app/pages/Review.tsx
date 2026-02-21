import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { Star, Send, TrendingUp } from "lucide-react";

export function Review() {
  const navigate = useNavigate();
  const { exchangeId } = useParams();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card rounded-3xl shadow-2xl border border-border p-12 max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#14b8a6] to-[#10b981] rounded-full flex items-center justify-center"
          >
            <TrendingUp className="w-12 h-12 text-white" />
          </motion.div>

          <h2 className="text-3xl mb-4 text-card-foreground" style={{ fontWeight: 700 }}>
            Review Submitted!
          </h2>

          <p className="text-muted-foreground mb-4">
            Thank you for your feedback
          </p>

          <div className="bg-gradient-to-r from-[#14b8a6]/10 to-[#10b981]/10 border border-[#14b8a6]/20 rounded-2xl p-6">
            <div className="text-4xl mb-2 bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
              96%
            </div>
            <p className="text-sm text-muted-foreground">Your New Trust Score</p>
            <p className="text-xs text-[#14b8a6] mt-2">↑ +2% from last exchange</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-8">
            <div className="text-3xl mb-2 bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
              SeekhoDo
            </div>
            <h2 className="text-2xl mt-4 text-foreground" style={{ fontWeight: 600 }}>
              Rate Your Experience
            </h2>
            <p className="text-muted-foreground">
              Exchange with <span className="text-[#14b8a6]" style={{ fontWeight: 600 }}>Priya Sharma</span>
            </p>
          </div>

          <div className="bg-card rounded-3xl shadow-2xl border border-border p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Exchange Summary */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#14b8a6]/10 border border-[#14b8a6]/20 rounded-xl p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">You taught</p>
                  <p className="text-lg text-[#14b8a6]" style={{ fontWeight: 600 }}>
                    Guitar
                  </p>
                </div>
                <div className="bg-[#10b981]/10 border border-[#10b981]/20 rounded-xl p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">You learned</p>
                  <p className="text-lg text-[#10b981]" style={{ fontWeight: 600 }}>
                    Photography
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-center mb-4 text-foreground" style={{ fontWeight: 600 }}>
                  How was your experience?
                </label>
                <div className="flex justify-center gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className="w-12 h-12"
                        fill={
                          star <= (hoveredRating || rating)
                            ? "#14b8a6"
                            : "none"
                        }
                        stroke={
                          star <= (hoveredRating || rating)
                            ? "#14b8a6"
                            : "#4b5563"
                        }
                      />
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center mt-4 text-muted-foreground"
                  >
                    {rating === 5 && "Excellent! 🌟"}
                    {rating === 4 && "Great! 👍"}
                    {rating === 3 && "Good 👌"}
                    {rating === 2 && "Could be better 🤔"}
                    {rating === 1 && "Needs improvement 😕"}
                  </motion.p>
                )}
              </div>

              {/* Feedback */}
              <div>
                <label className="block text-sm mb-2 text-foreground" style={{ fontWeight: 600 }}>
                  Share Your Feedback
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-muted text-foreground placeholder:text-muted-foreground focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/20 transition-all resize-none"
                  placeholder="What did you learn? How was the teaching style? Any suggestions?"
                  required
                />
              </div>

              {/* Impact Statement */}
              <div className="bg-gradient-to-br from-[#14b8a6]/10 to-[#10b981]/10 border border-[#14b8a6]/20 rounded-2xl p-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Your honest feedback helps build trust in the SeekhoDo community
                  and improves everyone's learning experience.
                </p>
              </div>

              <motion.button
                type="submit"
                disabled={rating === 0}
                whileHover={rating > 0 ? { scale: 1.02 } : {}}
                whileTap={rating > 0 ? { scale: 0.98 } : {}}
                className={`
                  w-full py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2
                  ${rating > 0
                    ? 'bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white hover:shadow-xl hover:shadow-[#14b8a6]/30'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                  }
                `}
              >
                Submit Review
                <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
