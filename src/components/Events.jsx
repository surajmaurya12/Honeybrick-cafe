import musicEvent from "../assets/image/music.jpg";
import latteWorkshop from "../assets/image/latte.jpg";
import standUpComedy from "../assets/image/standup.webp";

export default function Events() {
  const events = [
    {
      title: "Live Music Friday",
      date: "Oct 12",
      desc: "Enjoy jazz & coffee vibes",
      img: musicEvent,
    },
    {
      title: "Latte Art Workshop",
      date: "Oct 18",
      desc: "Learn from our baristas",
      img: latteWorkshop,
    },
     {
      title: "India's Stand-Up Comedy Night",
      date: "Oct 25",
      desc: "Laugh & sip special brews",
      img: standUpComedy,
    },
    // You can add more events here
  ];

  return (
    <section id="events" className="py-20 bg-yellow-950 text-center">
      <h2 className="text-4xl font-bold text-white mb-12">Upcoming Events</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4">
        {events.map((e, i) => (
          <div
            key={i}
            className="bg-red-100 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition cursor-pointer"
          >
            <img
              src={e.img}
              alt={e.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 text-left">
              <h3 className="text-2xl font-semibold text-red-950">{e.title}</h3>
              <p className="text-yellow-600 font-semibold mt-1">{e.date}</p>
              <p className="mt-2 text-gray-700">{e.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
