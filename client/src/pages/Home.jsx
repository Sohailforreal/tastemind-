export default function Home() {
  return (
    <div>
      <section className="h-[80vh] flex flex-col items-center justify-center text-center bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')] bg-cover bg-center text-white">
        <div className="bg-black/50 p-8 rounded-xl">
          <h1 className="text-5xl font-bold mb-4">Welcome to TasteMind</h1>
          <p className="text-lg mb-6">Great food, made just for you — safely.</p>
          <a href="/menu" className="bg-amber-500 px-6 py-3 rounded-full font-semibold hover:bg-amber-600">
            View Menu
          </a>
        </div>
      </section>

      <section className="py-16 px-8 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Meet Your AI Food Assistant</h2>
        <p className="text-zinc-600">
          Tell our assistant about your allergies or dietary needs once — 
          it'll remember and recommend the right dishes for you, every time you visit.
        </p>
      </section>
    </div>
  );
}