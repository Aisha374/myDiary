import React from "react";

export default function Features() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        Features
      </h1>

      {/* Cards Container */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2919/2919592.png"
            alt="Private Writing"
            className="w-20 mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold mb-2">
            Write Privately
          </h2>
          <p className="text-gray-600">
            Write your thoughts freely and keep your diary fully private & secure.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1041/1041916.png"
            alt="Secure Diary"
            className="w-20 mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold mb-2">
            Protect Your Diary
          </h2>
          <p className="text-gray-600">
            Your diary is protected with authentication and privacy-first design.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1077/1077114.png"
            alt="Collaborate"
            className="w-20 mx-auto mb-4"
          />
          <h2 className="text-xl font-semibold mb-2">
            Collaborate with Friends
          </h2>
          <p className="text-gray-600">
            Share selected notes and collaborate with your trusted friends.
          </p>
        </div>

      </div>
    </section>
  );
}
