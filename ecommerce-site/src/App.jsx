import "./App.css";
import Home from "./pages/Home";
import { products } from "./data/products";

function App() {
  return (
    <>
      <Home products={products} />
    </>
  );
}

export default App;
