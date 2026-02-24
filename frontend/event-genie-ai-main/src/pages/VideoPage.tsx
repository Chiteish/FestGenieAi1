import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Play } from "lucide-react";
import MicButton from "../components/MicButton";
import FloatingShapes from "../components/FloatingShapes";
import GlassCard from "../components/GlassCard";

const VideoPage = () => {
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
          <span className="text-3d-hero">AI Video</span>{" "}
          <span className="text-3d-white">Generator</span>
        </h1>
        <p className="text-3d-muted text-lg">Describe your event and we'll create the video</p>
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
              <GlassCard className="max-w-lg w-full">
                <div className="aspect-video rounded-xl bg-gradient-to-br from-neon-purple/20 via-neon-blue/10 to-neon-cyan/20 flex flex-col items-center justify-center gap-4 border border-glass-border/20 relative overflow-hidden">
                  <motion.div
                    className="w-20 h-20 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center cursor-pointer border border-foreground/20"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="w-8 h-8 text-foreground ml-1" />
                  </motion.div>
                  <div className="text-center">
                    <p className="text-3d font-display font-semibold">
                      🎬 Event Promo Video
                    </p>
                    <p className="text-3d-muted text-sm">0:30 • AI Generated</p>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted/40">
                    <motion.div
                      className="h-full bg-gradient-to-r from-neon-blue to-neon-purple"
                      initial={{ width: "0%" }}
                      animate={{ width: "35%" }}
                      transition={{ duration: 2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </GlassCard>

              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.98, y: 1 }}
                  className="btn-3d-purple text-3d-white flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Video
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

export default VideoPage;
