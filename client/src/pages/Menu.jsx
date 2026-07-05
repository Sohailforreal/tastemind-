import { useState } from "react";
import menuData from "../data/menuData";
import MenuCard from "../components/MenuCard";

const categories = ["All", "Starters", "Main Course", "Desserts"];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredDishes =
    activeCategory === "All"
      ? menuData
      : menuData.filter((dish) => dish.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      <h1 className="text-4xl font-bold text-center mb-2">Our Menu</h1>
      <p className="text-center text-zinc-600 mb-8">
        Fresh, flavorful dishes — tell our AI assistant your allergies for personalized picks.
      </p>

      <div className="flex justify-center gap-4 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium border ${
              activeCategory === cat
                ? "bg-amber-500 text-white border-amber-500"
                : "bg-white text-zinc-700 border-zinc-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDishes.map((dish) => (
          <MenuCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
}