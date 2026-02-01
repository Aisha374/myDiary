import { motion } from "framer-motion";

const heading = "Write Your Story";

export default function Hero() {
  return (
    <section className="relative h-[70vh] overflow-hidden">

      {/* Animated Background Image */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.15, y: -25 }}
        transition={{
          duration: 6,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://tse2.mm.bing.net/th/id/OIP.1ETFG5GOSX0-_t99wKK3_wHaE8?pid=Api&P=0&h=180')",
        }}
      />

      

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40" />

      {/* CONTENT */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-6">
        <div>

          {/* WORD STAGGER (SLOWER & NOTICEABLE) */}
          <h1 className="text-5xl md:text-6xl font-bold italic text-white">
            {heading.split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.35 }}
                className="inline-block mr-3"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* SUBTEXT FADE */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-4 text-lg text-white/90"
          >
            A private space for your thoughts and memories
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="mt-8 flex justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-pink-700 text-white px-6 py-3 rounded-xl font-bold italic shadow-lg"
            >
              Get Started
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      
    </section>
  );
}
