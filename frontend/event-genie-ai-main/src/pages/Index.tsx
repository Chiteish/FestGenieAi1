import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Image, Video, Sparkles, Zap, Wand2, Mic } from "lucide-react";
import FloatingShapes from "../components/FloatingShapes";

const features = [
  {
    icon: Mic,
    title: "Voice-Powered",
    description: "Just speak your idea and watch it come to life with AI magic.",
  },
  {
    icon: Image,
    title: "Instant Posters",
    description: "Generate stunning event posters in seconds from voice input.",
  },
  {
    icon: Video,
    title: "AI Videos",
    description: "Create dynamic promotional videos with a single voice command.",
  },
  {
    icon: Wand2,
    title: "Smart Design",
    description: "AI understands context and creates perfectly themed visuals.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Get professional results in under 30 seconds.",
  },
  {
    icon: Sparkles,
    title: "Multi-Format",
    description: "Export in any format — social media, print, or web-ready.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <FloatingShapes />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20">
        {/* Animated gradient orb */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-15 blur-3xl"
          style={{
            background: "linear-gradient(135deg, hsl(210 100% 56%), hsl(270 80% 60%), hsl(185 100% 55%))",
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 text-center max-w-4xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 mb-8"
          >
            <Sparkles className="w-4 h-4 text-neon-cyan" />
            <span className="text-sm text-3d-muted">Powered by Multimodal AI</span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight animate-float-hero"
          >
            <span className="text-3d-hero">Multimodal AI</span>
            <br />
            <span className="text-3d-white">Event Creator</span>
          </motion.h1>

          <p className="text-xl md:text-2xl text-3d-subtle mb-12 max-w-2xl mx-auto">
            Generate Posters & Videos from Voice Instantly
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98, y: 1 }}
              onClick={() => navigate("/poster")}
              className="btn-3d-blue text-3d-white flex items-center justify-center gap-3 min-w-[220px]"
            >
              <Image className="w-6 h-6" />
              Generate Poster
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98, y: 1 }}
              onClick={() => navigate("/video")}
              className="btn-3d-purple text-3d-white flex items-center justify-center gap-3 min-w-[220px]"
            >
              <Video className="w-6 h-6" />
              Generate Video
            </motion.button>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1.5">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-6 pb-32 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            <span className="text-3d-white">Explore </span>
            <span className="text-3d-hero">Main Features</span>
          </h2>
          <p className="text-3d-muted text-lg max-w-xl mx-auto">
            Everything you need to create stunning event content with AI
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass p-8 group cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center mb-5 group-hover:neon-glow-blue transition-shadow duration-500">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold text-3d mb-2">
                {feature.title}
              </h3>
              <p className="text-3d-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default Index;
