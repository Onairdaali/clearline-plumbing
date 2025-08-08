export default function HomePage() {
  return (
    <section
      className="relative w-full h-screen bg-[url('/plumbing-bg.jpg')] bg-cover bg-center flex items-center justify-center"
    >
      {/* Dark Blue Overlay */}
      <div className="absolute inset-0 bg-blue-900/70 backdrop-blur-sm z-0" />

      {/* Foreground Content */}
      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
          ClearLine Plumbing
        </h1>
        <p className="text-lg md:text-2xl mb-6 max-w-2xl mx-auto">
          Fast, Reliable, and Affordable Plumbing Solutions Across Kenya.
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl shadow hover:bg-blue-100 transition duration-300"
        >
          Request Service
        </a>
      </div>
    </section>
  );
}
