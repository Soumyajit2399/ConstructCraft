import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";

function Marketplace() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data || []);
  };

  const filteredProducts = products.filter((product) => {
    const matchSearch =
      product.name
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      product.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-5xl font-bold text-center mb-8">
        Material Marketplace
      </h1>

      <div className="max-w-2xl mx-auto mb-6">

        <input
          type="text"
          placeholder="Search Materials..."
          className="w-full p-4 rounded-xl border shadow"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-10">

        {[
          "All",
          "Cement",
          "Steel",
          "Bricks",
          "Sand",
        ].map((item) => (

          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`px-5 py-2 rounded-lg ${
              category === item
                ? "bg-orange-500 text-white"
                : "bg-white"
            }`}
          >
            {item}
          </button>

        ))}

      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </div>
  );
}

export default Marketplace;