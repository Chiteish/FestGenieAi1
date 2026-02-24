import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff } from "lucide-react";

interface MicButtonProps {
  isRecording: boolean;
  onClick: () => void;
}

const MicButton = ({ isRecording, onClick }: MicButtonProps) => {
  return (
    <div className="flex flex-col items-center gap-6">
      <motion.button
        onClick={onClick}
        className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-colors duration-300 ${
          isRecording
            ? "bg-gradient-to-br from-red-500 to-red-700"
            : "bg-gradient-to-br from-neon-blue to-neon-purple"
        }`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          boxShadow: isRecording
            ? '0 4px 6px hsl(0 70% 20% / 0.5), 0 8px 32px hsl(0 70% 50% / 0.4), inset 0 1px 0 hsl(0 70% 80% / 0.2)'
            : '0 4px 6px hsl(210 100% 20% / 0.5), 0 8px 32px hsl(210 100% 56% / 0.4), 0 16px 48px hsl(270 80% 60% / 0.15), inset 0 1px 0 hsl(210 100% 80% / 0.2)',
        }}
      >
        <AnimatePresence>
          {isRecording && (
            <>
              {[1, 2, 3].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute inset-0 rounded-full border-2 border-red-400/40"
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 1.5 + ring * 0.3, opacity: 0 }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: ring * 0.3,
                    ease: "easeOut",
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {!isRecording && (
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              boxShadow: [
                "0 0 20px hsl(210 100% 56% / 0.4), 0 0 40px hsl(210 100% 56% / 0.2)",
                "0 0 40px hsl(270 80% 60% / 0.4), 0 0 80px hsl(270 80% 60% / 0.2)",
                "0 0 20px hsl(210 100% 56% / 0.4), 0 0 40px hsl(210 100% 56% / 0.2)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        <motion.div
          animate={isRecording ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.5, repeat: Infinity }}
        >
          {isRecording ? (
            <MicOff className="w-12 h-12 text-foreground" />
          ) : (
            <Mic className="w-12 h-12 text-foreground" />
          )}
        </motion.div>
      </motion.button>

      <motion.p
        className="text-3d-subtle text-lg font-medium"
        animate={isRecording ? { opacity: [1, 0.5, 1] } : {}}
        transition={{ duration: 1, repeat: Infinity }}
      >
        {isRecording ? "Listening..." : "Tap to Speak"}
      </motion.p>
    </div>
  );
};

export default MicButton;
