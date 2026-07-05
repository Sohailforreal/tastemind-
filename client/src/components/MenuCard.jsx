export default function MenuCard({ dish }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img src={dish.image} alt={dish.name} className="h-48 w-full object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-bold">{dish.name}</h3>
          <span className="text-amber-600 font-semibold">₹{dish.price}</span>
        </div>
        <p className="text-sm text-zinc-600 mb-3">{dish.description}</p>
        <div className="flex flex-wrap gap-2">
          {dish.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-zinc-100 text-zinc-700 px-2 py-1 rounded-full border"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}