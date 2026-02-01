export default function WhyDiary() {
  return (
    <section className="relative py-24 px-6 flex justify-center bg-gradient-to-b from-pink-50 to-white">
      
      {/* Frame */}
      <div
        className="
          relative max-w-4xl
          bg-white/90 backdrop-blur-md
          border border-pink-200
          shadow-xl
          rounded-3xl
          px-10 py-16
        "
      >
        {/* Heading */}
        <h1 className="text-4xl font-bold italic mb-10 text-center text-gray-800">
          Why Write a Diary?
        </h1>

        {/* Content */}
        <div className="space-y-6 text-lg leading-relaxed text-gray-700">
          <p>
            In a world that never slows down, a diary becomes a place where you
            finally can.
          </p>

          <p>
            Writing a diary is not about perfect words or beautiful handwriting.
            It’s about honesty — a quiet conversation with yourself.
          </p>

          <p>
            When you write, you give your thoughts a home. You stop carrying
            everything inside your mind.
          </p>

          <p>
            A diary listens without judging. You can write what you can’t say out
            loud — your fears, dreams, mistakes, hopes, and questions.
          </p>

          <p className="italic text-pink-700 text-center mt-10">
            “Paper has more patience than people.”
          </p>
        </div>
      </div>

    </section>
  );
}
