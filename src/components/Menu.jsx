import { useState } from "react";
import Burger from "../assets/image/fastfood4.jpg";
import sandwich from "../assets/image/sandwich.jpg";
import Fries from "../assets/image/fastfood2.jpg";
import coffee from "../assets/image/coffee1.jpg";
import Espresso from "../assets/image/coffee.jpg";
import latte from "../assets/image/coffee2.jpg";
import caramel from "../assets/image/caramel.jpg";
import masalaTea from "../assets/image/tea3.jpg";
import tea from "../assets/image/tea1.jpg";
import tea1 from "../assets/image/tea3.jpg";

export default function Menu() {
  const [selectedDish, setSelectedDish] = useState(null);
  const menuItems = {
    Coffee: [
      {
        name: "Espresso",
        price: "$3",
        img: Espresso,
        desc: "Strong black coffee shot for a morning boost.",
      },
      {
        name: "Cappuccino",
        price: "$4",
        img: coffee,
        desc: "Espresso with steamed milk foam, perfect balance.",
      },
      {
        name: "Latte",
        price: "$4.5",
        img: latte,
        desc: "Smooth milk coffee topped with light foam.",
      },
      {
        name: "Mocha",
        price: "$5",
        img: caramel,
        desc: "Chocolate-flavored latte for chocolate lovers.",
      },
    ],
    Tea: [
      {
        name: "Masala Chai",
        price: "$3",
        img:masalaTea,
        desc: "Indian spiced milk tea, warm and cozy.",
      },
      {
        name: "Green Tea",
        price: "$2.5",
        img:tea,
        desc: "Light and healthy brew to refresh your day.",
      },
      {
        name: "Iced Tea",
        price: "$3.5",
        img: tea1,
        desc: "Chilled black tea with lemon and mint.",
      },
    ],
    Bakery: [
      {
        name: "Croissant",
        price: "$2",
        img: "https://source.unsplash.com/400x400/?croissant",
        desc: "Buttery French pastry, perfect with coffee.",
      },
      {
        name: "Muffin",
        price: "$2.5",
        img: "https://source.unsplash.com/400x400/?muffin",
        desc: "Soft chocolate or blueberry muffin.",
      },
      {
        name: "Brownie",
        price: "$3",
        img: "https://source.unsplash.com/400x400/?brownie",
        desc: "Fudgy chocolate brownie baked to perfection.",
      },
    ],
    "Fast Food": [
      {
        name: "Cheese Burger",
        price: "$5",
        img: Burger,
        desc: "Juicy grilled patty with melted cheese and lettuce.",
      },
      {
        name: "Veg Sandwich",
        price: "$4",
        img: sandwich,
        desc: "Fresh vegetables with melted cheese in toasted bread.",
      },
      {
        name: "French Fries",
        price: "$3",
        img: Fries,
        desc: "Golden crispy fries served hot.",
      },
    ],
  };
  return (
    <section id="menu" className="py-20 bg-yellow-950 text-center text-white">
      {" "}
      <h2 className="text-4xl font-bold mb-10 text-brown-800">Our Menu</h2>{" "}
      <div className="max-w-5xl mx-auto space-y-12 px-4">
        {" "}
        {Object.entries(menuItems).map(([category, items]) => (
          <div key={category}>
            {" "}
            <h3 className="text-2xl font-semibold text-white mb-8 border-b-8 border-red-800 inline-block pb-1">
              {" "}
              {category}{" "}
            </h3>{" "}
            <ul className="space-y-3">
              {" "}
              {items.map((item) => (
                <li
                  key={item.name}
                  className="cursor-pointer bg-red-100 rounded-xl shadow hover:shadow-lg transition p-4 flex justify-between items-center hover:-translate-y-1"
                  onClick={() => setSelectedDish(item)}
                >
                  {" "}
                  <span className="font-medium text-red-950">
                    {item.name}
                  </span>{" "}
                  <span className="font-semibold text-red-950">
                    {item.price}
                  </span>{" "}
                </li>
              ))}{" "}
            </ul>{" "}
          </div>
        ))}{" "}
      </div>{" "}
      {/* Popup Modal */}{" "}
      {selectedDish && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          {" "}
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full relative animate-fadeIn">
            {" "}
            <button
              onClick={() => setSelectedDish(null)}
              className="absolute top-3 right-3 bg-red-950 text-brown-800 rounded-full px-3 py-1 font-bold hover:bg-red-800 transition"
            >
              {" "}
              ✕{" "}
            </button>{" "}
            <img
              src={selectedDish.img}
              alt={selectedDish.name}
              className="w-full h-56 object-cover rounded-t-2xl"
            />{" "}
            <div className="p-6 text-left">
              {" "}
              <h3 className="text-2xl font-bold text-brown-800 mb-2">
                {selectedDish.name}
              </h3>{" "}
              <p className="text-lg font-semibold text-red-950 mb-2">
                {selectedDish.price}
              </p>{" "}
              <p className="text-gray-600 mb-4">{selectedDish.desc}</p>{" "}
              <button className="bg-red-950 text-white font-semibold px-6 py-2 rounded-xl hover:scale-105 transition hover:bg-red-800">
                {" "}
                Order Now{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </div>
      )}{" "}
    </section>
  );
}
