import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, MessageCircle, BarChart3, Zap, Shield, Sparkles } from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Real-Time Status",
    description:
      "Monitor your cat's hunger, mood, and energy levels with beautiful animated progress bars.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Heart,
    title: "Interactive Care",
    description:
      "Feed, play, pet, and let your cat sleep. Every action affects their wellbeing in a realistic way.",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: MessageCircle,
    title: "AI Cat Chat",
    description:
      "Have real conversations with your cat powered by GPT-4o. Your cat responds based on their mood!",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Zap,
    title: "Live Simulation",
    description:
      "Your cat's needs change over time. Check in regularly to keep them happy and healthy.",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: Sparkles,
    title: "Food Recommendations",
    description:
      "Get personalized food suggestions based on your cat's current hunger and mood.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Shield,
    title: "Activity History",
    description:
      "Track every interaction with your cat. Filter, sort, and relive your best moments.",
    color: "bg-green-100 text-green-600",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-cream-50 to-white">
      {/* Nav */}
      <nav className="border-b border-orange-100 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐱</span>
            <span className="font-bold text-xl text-orange-600">MeowSense</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="outline" size="sm">
                Log In
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-4 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-700 mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          AI-Powered Virtual Cat Companion
        </div>

        <div className="text-8xl mb-6 animate-cat-bounce inline-block">🐱</div>

        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Your Virtual Cat
          <br />
          <span className="text-orange-500">Awaits You</span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Adopt a virtual cat, care for them daily, and chat with them using AI.
          Watch their mood change based on your attention. No allergies, pure joy.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/register">
            <Button size="lg" className="text-base px-8">
              Adopt Your Cat Free 🐾
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="text-base px-8">
              I Have a Cat
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-12 mt-16 text-center">
          {[
            { value: "3", label: "Cat stats to monitor" },
            { value: "4", label: "Interactive actions" },
            { value: "AI", label: "Powered conversations" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-orange-500">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Cat Preview */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-orange-100 shadow-lg p-8 max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl">😸</div>
            <div>
              <h3 className="font-bold text-xl text-gray-900">Whiskers</h3>
              <p className="text-gray-500 text-sm">Your virtual companion</p>
            </div>
            <div className="ml-auto flex gap-2">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Happy</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Full</span>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label: "🍽️ Hunger", value: 75, color: "bg-orange-400" },
              { label: "💝 Mood", value: 88, color: "bg-pink-400" },
              { label: "⚡ Energy", value: 62, color: "bg-yellow-400" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-600 w-24">{stat.label}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${stat.color} transition-all`}
                    style={{ width: `${stat.value}%` }}
                  />
                </div>
                <span className="text-sm text-gray-500 w-8 text-right">{stat.value}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            {["🍽️ Feed", "🎾 Play", "🤝 Pet", "😴 Sleep"].map((action) => (
              <div
                key={action}
                className="flex-1 py-2 rounded-xl bg-orange-50 text-center text-sm font-medium text-orange-700 border border-orange-100"
              >
                {action}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Everything Your Cat Needs
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            A complete virtual pet experience with AI-powered interactions and real-time simulation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-2xl ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-3xl p-12 text-center text-white">
          <div className="text-5xl mb-4">🐾</div>
          <h2 className="text-3xl font-bold mb-4">Ready to Meet Your Cat?</h2>
          <p className="text-orange-100 mb-8 max-w-md mx-auto">
            Create your free account and adopt your virtual cat in seconds.
            No credit card required.
          </p>
          <Link href="/register">
            <Button
              size="lg"
              className="bg-white text-orange-600 hover:bg-orange-50 text-base px-8"
            >
              Adopt Now — It&apos;s Free 🐱
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-orange-100 bg-white py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🐱</span>
            <span className="font-semibold text-gray-700">MeowSense</span>
          </div>
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} MeowSense. Made with 🧡 for cat lovers.
          </p>
        </div>
      </footer>
    </div>
  );
}
