import { motion } from 'motion/react';

export function GameBoard() {
  // Ludo board grid - simplified visual representation
  const renderBoard = () => {
    return (
      <div className="aspect-square bg-white rounded-lg shadow-2xl p-2">
        {/* Board Container - 3x3 major sections */}
        <div className="grid grid-cols-3 grid-rows-3 gap-1 h-full">
          {/* Red Home Area (Top Left) */}
          <div className="bg-red-100 rounded-tl-lg border-4 border-red-500 p-2">
            <div className="grid grid-cols-2 gap-2 h-full">
              {[1, 2, 3, 4].map((token) => (
                <motion.div
                  key={`red-${token}`}
                  className="bg-red-500 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                />
              ))}
            </div>
          </div>

          {/* Top Center Path */}
          <div className="grid grid-rows-6 gap-0.5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={`top-${i}`}
                className={`${
                  i === 3 ? 'bg-red-300' : 'bg-gray-100'
                } border border-gray-300`}
              />
            ))}
          </div>

          {/* Green Home Area (Top Right) */}
          <div className="bg-green-100 rounded-tr-lg border-4 border-green-500 p-2">
            <div className="grid grid-cols-2 gap-2 h-full">
              {[1, 2, 3, 4].map((token) => (
                <motion.div
                  key={`green-${token}`}
                  className="bg-green-500 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                />
              ))}
            </div>
          </div>

          {/* Left Path */}
          <div className="grid grid-cols-6 gap-0.5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={`left-${i}`}
                className={`${
                  i === 3 ? 'bg-blue-300' : 'bg-gray-100'
                } border border-gray-300`}
              />
            ))}
          </div>

          {/* Center Safe Zone */}
          <div className="bg-gradient-to-br from-yellow-200 via-red-200 to-green-200 flex items-center justify-center">
            <div className="w-3/4 h-3/4 bg-white rounded-full border-4 border-gray-300 flex items-center justify-center">
              <div className="w-1/2 h-1/2 bg-yellow-400 rounded-full shadow-inner" />
            </div>
          </div>

          {/* Right Path */}
          <div className="grid grid-cols-6 gap-0.5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={`right-${i}`}
                className={`${
                  i === 4 ? 'bg-yellow-300' : 'bg-gray-100'
                } border border-gray-300`}
              />
            ))}
          </div>

          {/* Blue Home Area (Bottom Left) */}
          <div className="bg-blue-100 rounded-bl-lg border-4 border-blue-500 p-2">
            <div className="grid grid-cols-2 gap-2 h-full">
              {[1, 2, 3, 4].map((token) => (
                <motion.div
                  key={`blue-${token}`}
                  className="bg-blue-500 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Center Path */}
          <div className="grid grid-rows-6 gap-0.5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={`bottom-${i}`}
                className={`${
                  i === 4 ? 'bg-green-300' : 'bg-gray-100'
                } border border-gray-300`}
              />
            ))}
          </div>

          {/* Yellow Home Area (Bottom Right) */}
          <div className="bg-yellow-100 rounded-br-lg border-4 border-yellow-500 p-2">
            <div className="grid grid-cols-2 gap-2 h-full">
              {[1, 2, 3, 4].map((token) => (
                <motion.div
                  key={`yellow-${token}`}
                  className="bg-yellow-500 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return <div className="w-full max-w-2xl mx-auto">{renderBoard()}</div>;
}