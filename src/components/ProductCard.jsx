import useCartStore from "../store/cartStore";

function ProductCard({ product }) {

  const addToCart =
    useCartStore((state) => state.addToCart);

  const image =
    product.image ||
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd";

  return (
    <div
      className="
      bg-white
      rounded-2xl
      overflow-hidden
      shadow-lg
      hover:shadow-2xl
      hover:-translate-y-2
      transition
    "
    >

      <img
        src={image}
        alt={product.name}
        className="h-52 w-full object-cover"
      />

      <div className="p-5">

        <span
          className="
          inline-block
          bg-orange-100
          text-orange-600
          px-3
          py-1
          rounded-full
          text-sm
          mb-3
        "
        >
          {product.category}
        </span>

        <h2 className="text-xl font-bold">
          {product.name}
        </h2>

        <p className="text-2xl font-bold text-orange-500 mt-2">
          ₹ {product.price}
        </p>

        <p className="text-green-600 mt-2">
          In Stock
        </p>

        <button
          onClick={() => {
            addToCart(product);
            alert(
              `${product.name} Added To Cart`
            );
          }}
          className="
          w-full
          mt-5
          bg-orange-500
          text-white
          py-3
          rounded-xl
          hover:bg-orange-600
          transition
        "
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;