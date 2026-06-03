function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24 flex flex-col lg:flex-row items-center justify-between gap-16">
      <div className="max-w-2xl">
        <h1 className="text-5xl font-bold mb-8">
          Hi, I'm ISHEJA ATETE SAMINA
        </h1>

        <p className="text-2xl text-gray-600 leading-relaxed mb-10">
          IT student entering year 3, passionate about software development and
          building practical solutions through programming.
        </p>

        <div className="flex gap-6">
          <a
            href="#contact"
            className="bg-black text-white px-8 py-4 rounded-2xl text-xl hover:bg-gray-800"
          >
            Get in touch
          </a>

          <a
            href="#projects"
            className="border border-gray-300 px-8 py-4 rounded-2xl text-xl bg-white hover:bg-gray-100"
          >
            View my work
          </a>
        </div>
      </div>

      <div>
        <img
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop"
          alt="profile"
          className="w-[420px] h-[500px] object-cover rounded-3xl shadow-xl"
        />
      </div>
    </section>
  );
}

export default Hero;
