import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Image } from "lucide-react";
import MicButton from "../components/MicButton";
import FloatingShapes from "../components/FloatingShapes";
import GlassCard from "../components/GlassCard";

const PosterPage = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleMicClick = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setShowResult(true);
      }, 3000);
    } else {
      setIsRecording(false);
      setShowResult(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen gradient-bg relative overflow-hidden flex flex-col items-center justify-center px-6 pt-24 pb-12"
    >
      <FloatingShapes />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 text-center mb-10"
      >
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-2">
          <span className="text-3d-hero">AI Poster</span>{" "}
          <span className="text-3d-white">Generator</span>
        </h1>
        <p className="text-3d-muted text-lg">Describe your event and we'll create the poster</p>
      </motion.div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key="mic"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
            >
              <MicButton isRecording={isRecording} onClick={handleMicClick} />
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center gap-8"
            >
              <GlassCard className="max-w-md w-full">
                <div className="aspect-[3/4] rounded-xl bg-gradient-to-br from-neon-blue/20 via-neon-purple/10 to-neon-cyan/20 flex flex-col items-center justify-center gap-4 border border-glass-border/20">
                  <Image className="w-16 h-16 text-primary/60" />
                  <div className="text-center px-6">
                    <p className="text-3d font-display font-semibold text-lg mb-1">
                      🎉 Music Fest 2026
                    </p>
                    <p className="text-3d-muted text-sm">
                      AI-Generated Poster Preview
                    </p>
                  </div>
                </div>
              </GlassCard>

              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.98, y: 1 }}
                  className="btn-3d-blue text-3d-white flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Poster
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowResult(false)}
                  className="glass px-6 py-3 text-3d-muted hover:text-3d-subtle transition-colors link-3d"
                >
                  Try Again
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default PosterPage;
