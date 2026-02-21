import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { 
  ArrowLeft, 
  BadgeCheck, 
  MapPin, 
  Award,
  Star,
  TrendingUp,
  Users,
  Calendar
} from "lucide-react";

export function PublicProfile() {
  const navigate = useNavigate();
  const { userId } = useParams();

  const profile = {
    name: "Priya Sharma",
    location: "Mumbai, Andheri",
    bio: "Passionate photographer and creative professional. I believe in the power of visual storytelling and love teaching others the art of capturing moments. Looking to expand my musical horizons!",
    joinedDate: "January 2026",
    trustScore: 92,
    totalExchanges: 18,
    skills: [
      {
        name: "Photography",
        level: "Professional",
        verified: true,
        confidence: 95,
        badge: "Expert Photographer",
      },
      {
        name: "Photoshop",
        level: "Advanced",
        verified: true,
        confidence: 88,
        badge: "Advanced Designer",
      },
      {
        name: "Video Editing",
        level: "Advanced",
        verified: false,
        confidence: 0,
      },
    ],
    wantsToLearn: ["Guitar", "Cooking", "Spanish"],
    reviews: [
      {
        from: "Rahul Kumar",
        rating: 5,
        comment: "Excellent teacher! Priya's photography sessions were incredibly insightful. She has a great way of explaining complex concepts in simple terms.",
        skill: "Photography",
        date: "Feb 10, 2026",
      },
      {
        from: "Ananya Patel",
        rating: 5,
        comment: "Very patient and knowledgeable. Learned so much about portrait photography. Highly recommend!",
        skill: "Photography",
        date: "Jan 28, 2026",
      },
      {
        from: "Vikram Singh",
        rating: 4,
        comment: "Great experience overall. Priya is very skilled in Photoshop and shares practical tips.",
        skill: "Photoshop",
        date: "Jan 15, 2026",
      },
    ],
  };

  const avgRating = profile.reviews.reduce((acc, r) => acc + r.rating, 0) / profile.reviews.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fafaf8] via-[#f0fdf4] to-[#f0fdfa]">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-[#14b8a6] transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Profile Header */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#14b8a6] to-[#10b981] flex items-center justify-center text-white text-4xl flex-shrink-0" style={{ fontWeight: 600 }}>
                {profile.name.split(' ').map(n => n[0]).join('')}
              </div>

              <div className="flex-1">
                <h1 className="text-3xl mb-2" style={{ fontWeight: 700 }}>
                  {profile.name}
                </h1>
                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <MapPin className="w-4 h-4" />
                  {profile.location}
                </div>
                <p className="text-gray-700 mb-6">{profile.bio}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-[#14b8a6]/10 to-[#10b981]/10 rounded-xl p-4 text-center">
                    <TrendingUp className="w-6 h-6 text-[#14b8a6] mx-auto mb-2" />
                    <div className="text-2xl mb-1" style={{ fontWeight: 700 }}>
                      {profile.trustScore}%
                    </div>
                    <div className="text-xs text-gray-600">Trust Score</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#14b8a6]/10 to-[#10b981]/10 rounded-xl p-4 text-center">
                    <Users className="w-6 h-6 text-[#10b981] mx-auto mb-2" />
                    <div className="text-2xl mb-1" style={{ fontWeight: 700 }}>
                      {profile.totalExchanges}
                    </div>
                    <div className="text-xs text-gray-600">Exchanges</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#14b8a6]/10 to-[#10b981]/10 rounded-xl p-4 text-center">
                    <Star className="w-6 h-6 text-[#14b8a6] mx-auto mb-2" />
                    <div className="text-2xl mb-1" style={{ fontWeight: 700 }}>
                      {avgRating.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-600">Avg Rating</div>
                  </div>
                  <div className="bg-gradient-to-br from-[#14b8a6]/10 to-[#10b981]/10 rounded-xl p-4 text-center">
                    <Calendar className="w-6 h-6 text-[#10b981] mx-auto mb-2" />
                    <div className="text-xs text-gray-600 mb-1">Joined</div>
                    <div className="text-sm" style={{ fontWeight: 600 }}>
                      {profile.joinedDate}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/exchange-request/${userId}`)}
              className="w-full md:w-auto mt-6 px-8 py-4 bg-gradient-to-r from-[#14b8a6] to-[#10b981] text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Request Exchange
            </motion.button>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Skills Offered */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl mb-6 flex items-center gap-2" style={{ fontWeight: 600 }}>
                <Award className="w-6 h-6 text-[#14b8a6]" />
                Skills Offered
              </h2>

              <div className="space-y-4">
                {profile.skills.map((skill, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 style={{ fontWeight: 600 }}>{skill.name}</h3>
                          {skill.verified && (
                            <BadgeCheck className="w-5 h-5 text-[#14b8a6]" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{skill.level}</p>
                        {skill.verified && skill.badge && (
                          <p className="text-xs text-[#14b8a6] mt-1">🏆 {skill.badge}</p>
                        )}
                      </div>
                      {skill.verified && (
                        <div className="text-right">
                          <div className="text-2xl text-[#14b8a6]" style={{ fontWeight: 700 }}>
                            {skill.confidence}%
                          </div>
                          <div className="text-xs text-gray-500">Confidence</div>
                        </div>
                      )}
                    </div>
                    {skill.verified && (
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#14b8a6] to-[#10b981]"
                          style={{ width: `${skill.confidence}%` }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Wants to Learn */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl mb-6" style={{ fontWeight: 600 }}>
                Wants to Learn
              </h2>

              <div className="flex flex-wrap gap-3">
                {profile.wantsToLearn.map((skill, index) => (
                  <span
                    key={index}
                    className="px-6 py-3 bg-[#10b981]/10 text-[#10b981] rounded-full"
                    style={{ fontWeight: 600 }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl flex items-center gap-2" style={{ fontWeight: 600 }}>
                <Star className="w-6 h-6 text-[#14b8a6]" />
                Reviews ({profile.reviews.length})
              </h2>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5"
                      fill={i < Math.round(avgRating) ? "#14b8a6" : "none"}
                      stroke={i < Math.round(avgRating) ? "#14b8a6" : "#d1d5db"}
                    />
                  ))}
                </div>
                <span className="text-gray-600">{avgRating.toFixed(1)}</span>
              </div>
            </div>

            <div className="space-y-6">
              {profile.reviews.map((review, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-gray-200 rounded-xl p-5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 style={{ fontWeight: 600 }}>{review.from}</h4>
                      <p className="text-sm text-gray-500">
                        {review.skill} • {review.date}
                      </p>
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4"
                          fill={i < review.rating ? "#14b8a6" : "none"}
                          stroke={i < review.rating ? "#14b8a6" : "#d1d5db"}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
