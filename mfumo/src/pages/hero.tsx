// import React from 'react'
import AbouHero from "../components/about_hero";

function Hero() {
  return (
    <>
    <section
      className="relative h-screen bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')] bg-cover bg-center"
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center pt-20">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 lg:px-8">

          {/* Left Side */}
          <div className="max-w-3xl">

            {/* Optional Badge */}
            {/* <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur-md">
              <span className="text-amber-400">✦</span>
              <span className="text-xs uppercase tracking-[0.35em] text-white">
                Michelin Recommended · Est. 1998
              </span>
            </div> */}

            {/* Heading */}
            <h1 className="font-serif font-bold leading-none text-white">

              <span className="block text-4xl md:text-5xl lg:text-6xl">
                Experience
              </span>

              <span className="mt-2 block text-5xl md:text-7xl lg:text-8xl">
                <span className="italic font-medium text-amber-400">
                  Extraordinary
                </span>{" "}
                Dining
              </span>

            </h1>

            {/* Description */}
            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-200 lg:text-2xl">
              Fresh ingredients, unforgettable flavors, and a warm atmosphere
              crafted for memorable moments — every evening, by candlelight.
            </p>

            {/* Buttons */}
            <div className="mt-12 flex flex-col gap-4 sm:flex-row">

              <button className="rounded-full bg-[#8B2323] px-10 py-4 text-lg font-semibold text-white transition duration-300 hover:scale-105 hover:bg-[#721b1b]">
                Reserve Table
              </button>

              <button className="rounded-full border border-amber-400/60 bg-white/10 px-10 py-4 text-lg font-semibold text-white backdrop-blur-md transition duration-300 hover:bg-white/20">
                View Menu
              </button>

            </div>

          </div>

          {/* Right Side Rating Card */}
          <div className="hidden lg:block">

            <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl shadow-2xl">

              <div className="flex items-center gap-5">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-400/20 text-3xl">
                  ⭐
                </div>

                <div>

                  <h3 className="text-5xl font-bold text-white">
                    4.9 <span className="text-2xl font-medium">/ 5</span>
                  </h3>

                  <p className="mt-2 text-lg text-gray-300">
                    3,200+ reviews
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>

    <AbouHero />
    </>
  );
}

export default Hero;
