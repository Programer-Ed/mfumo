import React from 'react'
import mainchef from "../assets/mainchef.jpg";

function AboutHero() {
  return (
    <section className="bg-[#F8F6F2] py-24">
  <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

    {/* Left Image */}
    <div className="relative">
      <img
        src={mainchef}
        alt="Restaurant Chef"
        className="h-[700px] w-full rounded-3xl object-cover"
      />

      {/* Floating Badge */}
      <div className="absolute -bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-white px-8 py-5 shadow-xl">

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-2xl">
          🏆
        </div>

        <div>
          <h4 className="font-serif text-2xl font-semibold text-gray-900">
            Award Winning
          </h4>

          <p className="text-gray-500">
            Fine Dining Experience
          </p>
        </div>

      </div>
    </div>

    {/* Right Content */}
    <div>

      {/* Small Heading */}
      <p className="mb-3 uppercase tracking-[0.3em] text-[#A52A2A]">
        Our Story
      </p>

      {/* Large Heading */}
      <h2 className="font-serif text-5xl font-bold leading-tight text-gray-900 lg:text-6xl">

        Where Tradition Meets

        <br />

        <span className="italic font-medium text-amber-500">
          Modern Taste
        </span>

      </h2>

      {/* Paragraph */}
      <p className="mt-10 text-lg leading-9 text-gray-600">
        What began as a small family dream has grown into one of the city's most
        cherished dining destinations. Founded in 1998, our restaurant was built
        on a simple belief: exceptional food brings people together.
      </p>

      <p className="mt-6 text-lg leading-9 text-gray-600">
        Every dish is thoughtfully crafted using fresh, locally sourced
        ingredients, blending timeless recipes with modern culinary artistry.
        Whether you're celebrating a special occasion or enjoying a quiet
        evening, we strive to make every visit warm, memorable, and filled with
        unforgettable flavors.
      </p>

      {/* Stats */}
      <div className="mt-12 grid grid-cols-2 gap-5 lg:grid-cols-4">

        <div className="rounded-2xl border bg-white p-7 text-center shadow-sm">

          <h3 className="font-serif text-4xl font-bold text-[#8B1E1E]">
            25+
          </h3>

          <p className="mt-2 text-sm uppercase tracking-widest text-gray-500">
            Years of Excellence
          </p>

        </div>

        <div className="rounded-2xl border bg-white p-7 text-center shadow-sm">

          <h3 className="font-serif text-4xl font-bold text-[#8B1E1E]">
            50K+
          </h3>

          <p className="mt-2 text-sm uppercase tracking-widest text-gray-500">
            Happy Guests
          </p>

        </div>

        <div className="rounded-2xl border bg-white p-7 text-center shadow-sm">

          <h3 className="font-serif text-4xl font-bold text-[#8B1E1E]">
            30+
          </h3>

          <p className="mt-2 text-sm uppercase tracking-widest text-gray-500">
            Signature Dishes
          </p>

        </div>

        <div className="rounded-2xl border bg-white p-7 text-center shadow-sm">

          <h3 className="font-serif text-4xl font-bold text-[#8B1E1E]">
            4.9★
          </h3>

          <p className="mt-2 text-sm uppercase tracking-widest text-gray-500">
            Average Rating
          </p>

        </div>

      </div>

      {/* Button */}
      <button className="mt-12 rounded-full border-2 border-[#8B1E1E] px-10 py-4 font-medium text-[#8B1E1E] transition-all duration-300 hover:bg-[#8B1E1E] hover:text-white">
        Discover Our Story
      </button>

    </div>

  </div>
</section>
  )
}

export default AboutHero