import { useEffect, useState } from "react";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ name: "", rating: 5, comment: "" });

  useEffect(() => {
    const fetchReviews = async () => {
      const snapshot = await getDocs(collection(db, "reviews"));
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setReviews(data);
    };
    fetchReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "reviews"), form);
    setReviews([...reviews, form]);
    setForm({ name: "", rating: 5, comment: "" });
  };

  return (
    <section id="reviews" className="py-20 bg-yellow-950 text-center p-4">
      <h2 className="text-4xl font-bold text-white mb-10">Customer Reviews</h2>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-10 space-y-4 bg-red-50 p-6 rounded-xl shadow">
        <input type="text" placeholder="Your Name" value={form.name} required
          onChange={(e) => setForm({...form, name: e.target.value})}
          className="w-full p-3 rounded border" />
        <select value={form.rating} onChange={(e) => setForm({...form, rating: e.target.value})} className="w-full p-3 rounded border">
          {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
        </select>
        <textarea placeholder="Your Review" value={form.comment} required
          onChange={(e) => setForm({...form, comment: e.target.value})}
          className="w-full p-3 rounded border" />
        <button type="submit" className="bg-red-950 text-white px-12 py-2 rounded-lg hover:bg-red-800 hover:text-brown-800 transition">Submit</button>
      </form>

      <div className="max-w-3xl mx-auto p-6 space-y-4">
        {reviews.map((r, i) => (
          <div key={i} className="bg-red-50 rounded-xl p-6 shadow text-left">
            <p className="font-semibold text-red-950">{r.name} - {r.rating} ⭐</p>
            <p className="mt-2 text-red-800">{r.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
