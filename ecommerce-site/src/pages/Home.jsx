function Home({ products }) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">
              Your collection
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Cart
            </h1>
          </div>
          <p className="text-sm text-slate-500">{products.length} items</p>
        </header>

        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-square overflow-hidden bg-slate-100 p-6">
                <img
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  src={item.image}
                  alt={item.name}
                />
              </div>
              <div className="p-5">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h2 className="font-semibold text-slate-900">{item.name}</h2>
                  <p className="whitespace-nowrap font-bold text-teal-700">
                    ${item.price.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm text-slate-500">
                  <span>Quantity</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
                    {item.quantity}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

export default Home;
