import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Zap } from 'lucide-react';

interface CaptureNotificationProps {
  show: boolean;
  capturer: string;
  victim: string;
  amount: number;
}

export function CaptureNotification({ show, capturer, victim, amount }: CaptureNotificationProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          transition={{ duration: 0.5 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg shadow-2xl p-6 border-4 border-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Zap className="w-8 h-8 text-yellow-500" />
              </div>
              <div className="text-black">
                <div className="font-bold text-lg flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Token Captured!
                </div>
                <div className="text-sm">
                  <span className="font-bold capitalize">{capturer}</span> captured{' '}
                  <span className="font-bold capitalize">{victim}</span>'s token
                </div>
                <div className="text-xl font-bold mt-1">
                  +{amount.toFixed(2)} XLM
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
