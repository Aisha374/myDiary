export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-pink-50 to-white border-t border-pink-200">
      <div className="max-w-6xl mx-auto px-6 py-14 text-center">

        {/* Brand */}
        <h2 className="text-2xl font-bold italic text-gray-800 mb-3">
          MyDiary
        </h2>

        <p className="text-gray-600 max-w-xl mx-auto mb-6">
          A quiet space to write your thoughts, protect your feelings,
          and keep memories safe — just for you.
        </p>

        {/* Links */}
        <div className="flex justify-center gap-8 text-gray-600 mb-8">

          <a href="#" className="hover:text-pink-600 transition">
            Contact-@AishaSingh
          </a>
        </div>

        {/* Quote */}
        <p className="italic text-pink-700 mb-6">
          “Some thoughts are meant to be written, not spoken.”
        </p>

        

      </div>
    </footer>
  );
}
