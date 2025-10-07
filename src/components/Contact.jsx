import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";
import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "messages"), form);
    alert("Message sent!");
    setForm({ name: "", email: "", message: "" });
  };

  const cafeDetails = [
    { icon: <FaMapMarkerAlt />, text: "293 Kakadev Cochings Gali, Kanpur, India" },
    { icon: <FaPhoneAlt />, text: "+91 1234567899" },
    { icon: <FaEnvelope />, text: "contact@honeybrick.com" },
    { icon: <FaClock />, text: "Opening Hours: Mon-Sun, 8:00 AM - 10:00 PM" },
  ];

  return (
    <section id="contact" className="py-20 bg-yellow-950 text-white">
      <h2 className="text-4xl font-bold text-white text-center mb-12">Contact Us</h2>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 px-6">
        {/* Left: Contact Form */}
        <form 
          onSubmit={handleSubmit} 
          className="flex-1 bg-red-50 p-8 rounded-xl shadow space-y-4 text-black"
        >
          <input 
            type="text" 
            placeholder="Your Name" 
            value={form.name} 
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          <input 
            type="email" 
            placeholder="Your Email" 
            value={form.email} 
            required
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          <textarea 
            placeholder="Your Message" 
            value={form.message} 
            required
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-red-400"
            rows={6}
          />
          <button 
            type="submit" 
            className="bg-red-950 text-white px-12 py-2 rounded-lg hover:bg-red-800 hover:text-brown-800 transition"
          >
            Send
          </button>
        </form>

        {/* Right: Café Details */}
        <div className="flex-1 bg-yellow-950 p-8 rounded-xl shadow space-y-6 text-gray-200 hover:bg-red-800 transition">
          <h3 className="text-2xl font-bold text-brown-800 mb-4">Our Café Details</h3>
          {cafeDetails.map((item, index) => (
            <div key={index} className="flex items-center gap-4 text-lg">
              <span className="text-red-400 text-xl">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
          <p className="mt-6 text-gray-300">
            Visit us for a cozy experience, delicious coffee, and a friendly atmosphere.
          </p>
        </div>
      </div>
    </section>
  );
}
