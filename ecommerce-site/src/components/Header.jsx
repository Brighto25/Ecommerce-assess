import { Link } from "react-router-dom";

function Header({ products }) {
  return (
    <header className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-teal-600">
          Your collection
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Cart
        </h1>
      </div>
      <nav>
        <Link to="/cart">Cart</Link>
      </nav>
      <p className="text-sm text-slate-500">{products.length} items</p>
    </header>
  );
}

export default Header;
