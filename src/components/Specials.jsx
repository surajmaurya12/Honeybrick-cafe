import { useState } from "react";
import Burger from "../assets/image/fastfood4.jpg";
import caramel from "../assets/image/caramel.jpg";
import Fries from "../assets/image/fastfood2.jpg";
import Pizza from "../assets/image/pizza1.jpg";
import Espresso from "../assets/image/coffee.jpg";
import sandwich from "../assets/image/sandwich.jpg";

export default function Specials() {
  const [selectedItem, setSelectedItem] = useState(null);

  const specials = [
    {
      name: "Cheese Burger",
    desc: "Juicy beef patty with melted cheese, fresh lettuce, tomato, and special sauce in a soft bun",
    price: "₹250",
    discount: "10% OFF",
    img: Burger,
    },
    {
    name: "French Fries",
    desc: "Crispy golden fries, lightly salted and served hot with ketchup",
    price: "₹120",
    discount: "5% OFF",
    img: Fries,
    },
    {
      name: "Caramel",
      desc: "Cold frappe topped with caramel drizzle",
      price: "₹200",
      discount: "5% OFF",
      img:caramel,
    },
    {
       name: "Veggie Pizza",
    desc: "Thin crust pizza topped with fresh vegetables and melted cheese",
    price: "₹350",
    discount: "15% OFF",
    img: Pizza,
    },
    {
      name: "Cheese Sandwich",
    desc: "Toasted sandwich with melted cheese, fresh veggies, and mayo",
    price: "₹130",
    discount: "10% OFF",
    img: sandwich,
    },
    {
      name: "Espresso Shot",
      desc: "Strong and aromatic espresso",
      price: "₹120",
      discount: "5% OFF",
      img:Espresso,
    },
  ];

  return (
    <section id="specials" className="py-20 bg-yellow-950 text-center text-white">
      <h2 className="text-4xl font-bold text-brown-800 mb-12">This Week’s Specials</h2>

      {/* Special items grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
        {specials.map((item, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden shadow hover:shadow-2xl hover:scale-105 transition cursor-pointer bg-red-100 text-gray-800"
            onClick={() => setSelectedItem(item)}
          >
            <img src={item.img} alt={item.name} className="w-full h-48 object-cover" />
            <div className="p-4 text-left">
              <h3 className="text-xl font-semibold text-red-950">{item.name}</h3>
              <p className="text-green-700 font-bold mt-1">{item.discount}</p>
              <p className="text-gray-950 mt-1">{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Popup */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-red-100 rounded-xl shadow-lg max-w-md w-full p-6 relative text-red-950">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-2xl font-bold"
              onClick={() => setSelectedItem(null)}
            >
              &times;
            </button>
            <img
              src={selectedItem.img}
              alt={selectedItem.name}
              className="w-full h-64 object-cover rounded-lg"
            />
            <h3 className="text-2xl font-bold text-brown-800 mt-4">{selectedItem.name}</h3>
            <p className="text-gray-700 mt-2">{selectedItem.desc}</p>
            <p className="text-green-700 font-bold mt-2 text-xl">{selectedItem.price}</p>
            <p className="text-red-500 font-semibold mt-1">{selectedItem.discount}</p>
          </div>
        </div>
      )}
    </section>
  );
}
