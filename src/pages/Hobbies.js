import React from "react";
import { motion } from "framer-motion";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";
import img8 from "../assets/img8.jpg";


/*
  Replace the placeholder images with your real travel/trekking photos.
  Put them in public/assets/travel1.jpg, travel2.jpg, etc.
*/

const HOBBIES = [
  { title: "Sam Houston Forest, TX", img: img1 },
  { title: "Tucson, AZ", img: img2 },
  { title: "Grand Canyon, AZ", img: img3 },
  { title: "Sedona, AZ", img: img4 },
  { title: "Mt. Lemmon, Tucson", img: img5 },
  { title: "Sabino Canyon, Tucson", img: img6,},
  { title: "Munnar, India", img: img7 },
  { title: "Ratangad, India", img: img8},
];

export default function Hobbies() {
  return (
    <section id="hobbies" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl mb-6">Travel & Trekking</h2>
        <p className="text-gray-300 mb-8">A selection from my travels — I’ll add more photos here as I upload them.</p>

        <div className="grid md:grid-cols-3 gap-6">
          {HOBBIES.map((h, i) => (
            <motion.div key={i} whileHover={{ scale: 1.02 }} className="rounded-xl overflow-hidden shadow-lg">
              <img src={h.img} alt={h.title} className="w-full h-64 object-cover" />
              <div className="p-4 bg-white/6">
                <h3 className="text-xl text-white">{h.title}</h3>
                <p className="text-gray-300 mt-2">{h.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
