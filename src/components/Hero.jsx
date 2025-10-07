import banner from "../assets/image/banner2.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white text-center relative"
      style={{ backgroundImage: `url(${banner})` }}
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Hero content */}
      <div className="relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Honeybrick Café
        </h1>
        <p className="text-2xl mb-8 drop-shadow-md animate-fadeIn">Sip. Chill. Repeat.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#menu"
            className="bg-red-950 text-brown-800 px-6 py-3 rounded-3xl font-semibold hover:scale-105 transition hover:bg-red-800"
          >
            Our Menu
          </a>
          <a
            href="#specials"
            className="bg-red-950 text-brown-800 px-6 py-3 rounded-3xl font-semibold hover:scale-105 transition hover:bg-red-800"
          >
            Current Offers
          </a>
        </div>
      </div>
    </section>
  );
}
