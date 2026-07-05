export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-8 py-16">
      <h1 className="text-4xl font-bold mb-6 text-center">About TasteMind</h1>

      <img
        src="https://images.unsplash.com/photo-1552566626-52f8b828add9"
        alt="Restaurant interior"
        className="rounded-2xl w-full h-72 object-cover mb-8"
      />

      <p className="text-zinc-700 mb-4 leading-relaxed">
        TasteMind started with a simple idea — great food should feel personal.
        Since 2015, we've been serving fresh, made-to-order dishes from a menu
        that blends comfort classics with healthy, thoughtful options.
      </p>

      <p className="text-zinc-700 mb-4 leading-relaxed">
        We know dining out can be tricky if you have allergies or dietary
        restrictions. That's why we built an AI assistant right into our
        website — tell it once about your allergies or health needs, and
        it'll remember and guide you to dishes that are safe and enjoyable,
        every time you visit.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 text-center">
        <div>
          <p className="text-3xl font-bold text-amber-500">10+</p>
          <p className="text-sm text-zinc-600">Years serving</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-amber-500">50+</p>
          <p className="text-sm text-zinc-600">Dishes</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-amber-500">100%</p>
          <p className="text-sm text-zinc-600">Fresh ingredients</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-amber-500">24/7</p>
          <p className="text-sm text-zinc-600">AI food assistant</p>
        </div>
      </div>
    </div>
  );
}