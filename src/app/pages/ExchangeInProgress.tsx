import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Send,
  CheckCircle2,
  Calendar,
  Clock,
  Video,
  MessageCircle
} from "lucide-react";

export function ExchangeInProgress() {
  const navigate = useNavigate();
  const { exchangeId } = useParams();
  const [message, setMessage] = useState("");

  const timeline = [
    { date: "Feb 15, 2026", title: "Exchange Started", status: "completed" },
    { date: "Feb 18, 2026", title: "First Session - Guitar Basics", status: "completed" },
    { date: "Feb 20, 2026", title: "Session - Photography Composition", status: "completed" },
    { date: "Feb 22, 2026", title: "Upcoming - Advanced Chords", status: "upcoming" },
    { date: "Feb 25, 2026", title: "Planned - Portrait Photography", status: "planned" },
  ];

  const messages = [
    { sender: "Priya", text: "Looking forward to our next session!", time: "2 hours ago" },
    { sender: "You", text: "Me too! I've been practicing the chords.", time: "1 hour ago" },
  ];

  const handleComplete = () => {
    navigate(`/review/${exchangeId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-muted-foreground hover:text-[#14b8a6] transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Exchange Info */}
          <div className="bg-card rounded-2xl shadow-lg border border-border p-8 mb-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-3xl mb-2 text-card-foreground" style={{ fontWeight: 700 }}>
                  Exchange with Priya Sharma
                </h1>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Started Feb 15, 2026
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    4 weeks duration
                  </div>
                </div>
              </div>
              <span className="px-4 py-2 bg-[#14b8a6] text-white rounded-full text-sm">
                In Progress
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#14b8a6]/10 border border-[#14b8a6]/20 rounded-xl p-4">
                <p className="text-sm text-muted-foreground mb-1">You're teaching</p>
                <p className="text-xl text-[#14b8a6]" style={{ fontWeight: 600 }}>
                  Guitar
                </p>
              </div>
              <div className="bg-[#10b981]/10 border border-[#10b981]/20 rounded-xl p-4">
                <p className="text-sm text-muted-foreground mb-1">You're learning</p>
                <p className="text-xl text-[#10b981]" style={{ fontWeight: 600 }}>
                  Photography
                </p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Timeline */}
            <div className="bg-card rounded-2xl shadow-lg border border-border p-6">
              <h2 className="text-xl mb-6 flex items-center gap-2 text-card-foreground" style={{ fontWeight: 600 }}>
                <Calendar className="w-6 h-6 text-[#14b8a6]" />
                Timeline
              </h2>

              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`
                          w-8 h-8 rounded-full flex items-center justify-center
                          ${item.status === "completed"
                            ? 'bg-[#14b8a6]'
                            : item.status === "upcoming"
                              ? 'bg-[#10b981]'
                              : 'bg-muted'
                          }
                        `}
                      >
                        {item.status === "completed" && (
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        )}
                        {item.status === "upcoming" && (
                          <Video className="w-5 h-5 text-white" />
                        )}
                      </div>
                      {index < timeline.length - 1 && (
                        <div
                          className={`w-0.5 h-12 ${item.status === "completed" ? 'bg-[#14b8a6]' : 'bg-border'
                            }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                      <p className="text-card-foreground" style={{ fontWeight: 600 }}>
                        {item.title}
                      </p>
                      {item.status === "upcoming" && (
                        <p className="text-sm text-[#10b981] mt-1">Tomorrow at 5:00 PM</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleComplete}
                className="w-full mt-6 py-3 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Mark Exchange as Complete
              </motion.button>
            </div>

            {/* Chat */}
            <div className="bg-card rounded-2xl shadow-lg border border-border p-6 flex flex-col" style={{ height: '600px' }}>
              <h2 className="text-xl mb-6 flex items-center gap-2 text-card-foreground" style={{ fontWeight: 600 }}>
                <MessageCircle className="w-6 h-6 text-[#14b8a6]" />
                Messages
              </h2>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto mb-4 space-y-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.sender === "You" ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`
                        max-w-xs px-4 py-3 rounded-2xl
                        ${msg.sender === "You"
                          ? 'bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-br-none'
                          : 'bg-muted text-foreground rounded-bl-none'
                        }
                      `}
                    >
                      <p className="mb-1">{msg.text}</p>
                      <p className={`text-xs ${msg.sender === "You" ? 'text-white/70' : 'text-muted-foreground'}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 rounded-xl border border-border bg-muted text-foreground placeholder:text-muted-foreground focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/20 transition-all"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && message.trim()) {
                      setMessage("");
                    }
                  }}
                />
                <button
                  onClick={() => message.trim() && setMessage("")}
                  className="px-4 py-3 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-xl hover:shadow-lg transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
