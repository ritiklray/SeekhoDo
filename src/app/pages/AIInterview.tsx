import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { Brain, Video, Award, RotateCcw, ArrowRight } from "lucide-react";

export function AIInterview() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timer, setTimer] = useState(60);
  const [isComplete, setIsComplete] = useState(false);
  const [score, setScore] = useState(0);

  const questions = [
    "Tell me about your experience with Guitar.",
    "What techniques are you most comfortable with?",
    "How would you teach a beginner to play their first chord?",
    "Describe a challenging piece you've learned recently.",
  ];

  useEffect(() => {
    if (isComplete) return;
    
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (currentQuestion < questions.length - 1) {
            setCurrentQuestion((q) => q + 1);
            return 60;
          } else {
            setIsComplete(true);
            setScore(Math.floor(Math.random() * 15) + 85); // Mock score 85-100
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQuestion, isComplete, questions.length]);

  const handleRetry = () => {
    setCurrentQuestion(0);
    setTimer(60);
    setIsComplete(false);
    setScore(0);
  };

  const handleContinue = () => {
    navigate("/dashboard");
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center px-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1829] to-[#0a1420]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#14b8a6] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#10b981] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-700" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-12 max-w-md w-full text-center relative z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#14b8a6] to-[#10b981] rounded-full flex items-center justify-center shadow-lg shadow-[#14b8a6]/30"
          >
            <Award className="w-12 h-12 text-white" />
          </motion.div>

          <h2 className="text-3xl mb-4 text-white" style={{ fontWeight: 700 }}>
            Verification Complete!
          </h2>

          <div className="mb-8">
            <div className="text-6xl mb-2 bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent" style={{ fontWeight: 700 }}>
              {score}%
            </div>
            <p className="text-gray-400">Skill Confidence Score</p>
          </div>

          <div className="bg-gradient-to-r from-[#14b8a6]/20 to-[#10b981]/20 border border-[#14b8a6]/30 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Award className="w-6 h-6 text-[#14b8a6]" />
              <span className="text-white" style={{ fontWeight: 600 }}>Badge Unlocked</span>
            </div>
            <p className="text-sm text-gray-400">Advanced Guitar Player</p>
          </div>

          <div className="flex gap-4">
            {score < 70 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleRetry}
                className="flex-1 px-6 py-3 border-2 border-white/20 text-gray-300 rounded-xl hover:border-[#14b8a6] hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Retry
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleContinue}
              className="flex-1 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white px-6 py-3 rounded-xl shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all flex items-center justify-center gap-2"
            >
              Continue
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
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
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Brain className="w-8 h-8 text-[#1e40af]" />
              <h2 className="text-2xl text-white" style={{ fontWeight: 600 }}>
                AI Verification Interview
              </h2>
            </div>
            <p className="text-gray-400">Skill: <span className="text-[#14b8a6]" style={{ fontWeight: 600 }}>Guitar</span></p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm text-gray-400">
                {Math.floor((currentQuestion / questions.length) * 100)}% Complete
              </span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#14b8a6] to-[#10b981]"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8 mb-8">
            {/* Camera Preview */}
            <div className="relative mb-8">
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden flex items-center justify-center border border-white/10">
                <Video className="w-16 h-16 text-white/50" />
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  Recording
                </div>
              </div>
            </div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-gradient-to-br from-[#1e40af]/20 to-[#14b8a6]/20 border border-[#1e40af]/30 rounded-2xl p-6 mb-6"
              >
                <h3 className="text-xl mb-2 text-white" style={{ fontWeight: 600 }}>
                  {questions[currentQuestion]}
                </h3>
                <p className="text-sm text-gray-400">Speak naturally and take your time</p>
              </motion.div>
            </AnimatePresence>

            {/* Timer */}
            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <div
                  className="text-5xl mb-1 bg-gradient-to-r from-[#14b8a6] to-[#10b981] bg-clip-text text-transparent"
                  style={{ fontWeight: 700 }}
                >
                  {timer}
                </div>
                <p className="text-sm text-gray-400">seconds remaining</p>
              </div>
            </div>

            {/* Voice Waveform Animation */}
            <div className="flex items-center justify-center gap-1 mt-6 h-12">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-gradient-to-t from-[#14b8a6] to-[#10b981] rounded-full"
                  animate={{
                    height: [10, Math.random() * 40 + 10, 10],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.05,
                  }}
                />
              ))}
            </div>

            {/* Next Button */}
            <div className="mt-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (currentQuestion < questions.length - 1) {
                    setCurrentQuestion((q) => q + 1);
                    setTimer(60);
                  } else {
                    setIsComplete(true);
                    setScore(Math.floor(Math.random() * 15) + 85);
                  }
                }}
                className="w-full bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white py-4 rounded-xl shadow-lg shadow-[#14b8a6]/30 hover:shadow-xl hover:shadow-[#14b8a6]/50 transition-all flex items-center justify-center gap-2"
              >
                {currentQuestion < questions.length - 1 ? 'Next Question' : 'Complete Interview'}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          <p className="text-center text-sm text-gray-400 mt-4">
            Click Next to move to the next question or wait for the timer
          </p>
        </motion.div>
      </div>
    </div>
  );
}