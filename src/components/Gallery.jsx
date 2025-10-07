import { useState } from "react";
import pizza from "../assets/image/pizza.jpg";
import desert from "../assets/image/desert.jpg";
import coffee from "../assets/image/coffee.jpg";
import fastfood1 from "../assets/image/fastfood1.jpg";
import tea from "../assets/image/tea.jpg";
import rice from "../assets/image/rice.jpg";

export default function Gallery() {
  const [selectedDish, setSelectedDish] = useState(null);

  const dishes = [
    { name: "Pizza", desc: "Cheesy and delicious", price: "₹250", img: pizza },
    { name: "Desert", desc: "Sweet treat to enjoy", price: "₹150", img: desert },
    { name: "Coffee", desc: "Freshly brewed", price: "₹120", img: coffee },
    { name: "Fast Food", desc: "Tasty and quick snack", price: "₹200", img: fastfood1 },
    { name: "Tea", desc: "Refreshing hot tea", price: "₹80", img: tea },
    { name: "Rice", desc: "Healthy and filling", price: "₹180", img: rice },
  ];

  return (
    <section id="gallery" className="py-20 text-center bg-yellow-950">
      <h2 className="text-4xl text-white font-bold mb-10">Gallery</h2>

      {/* Dish Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
        {dishes.map((dish, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-xl shadow-lg  hover:shadow-2xl transition cursor-pointer  bg-red-100"
            onClick={() => setSelectedDish(dish)}
          >
            <img
              src={dish.img}
              alt={dish.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-left ">
              <h3 className="text-xl font-semibold text-red-950">{dish.name}</h3>
              <p className="text-gray-600 mt-1">{dish.desc}</p>
              <p className="text-green-700 font-bold mt-2">{dish.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Popup */}
      {selectedDish && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ">
          <div className=" bg-red-100 rounded-xl shadow-lg max-w-md w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-2xl font-bold"
              onClick={() => setSelectedDish(null)}
            >
              &times;
            </button>
            <img
              src={selectedDish.img}
              alt={selectedDish.name}
              className="w-full h-64 object-cover rounded-lg"
            />
            <h3 className="text-2xl font-bold text-red-950 mt-4">{selectedDish.name}</h3>
            <p className="text-gray-700 mt-2">{selectedDish.desc}</p>
            <p className="text-green-700 font-bold mt-2 text-xl">{selectedDish.price}</p>
          </div>
        </div>
      )}
    </section>
  );
}
