import { useCart } from "../Context/CartContext";
import { useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";


const Card = ({ product }) => {
    const { addToCart } = useCart();
      const [isFavorite, setIsFavorite] = useState(false);


  return (
    <div className="overflow-hidden transition duration-300 transform bg-white rounded-lg shadow-md hover:scale-105 hover:shadow-xl">
      <div className="px-5 py-8 border-2 rounded-lg border-sky-500">
        <img
          className="m-auto product-item-img card-img-top"
          src={product.imageURL}
          alt="Card image"
          style={{ width: "80%", height: "150px" }}
        />
        <div className="pt-10 text-lg font-bold">
          <p className="pb-3">Product: {product.title}.</p>
          <p className="pb-3">Category: {product.category}.</p>
          <p className="pb-3">Color : {product.color}.</p>
          <p>
           Price : <span className="pr-3 line-through">{product.price} EGP </span>{product.salePrice} EGP{" "}
          </p>
        </div>
        <div className="flex flex-row justify-between">
          <button
        onClick={() => addToCart(product)}
         className="px-4 py-2 mt-5 font-bold text-white bg-blue-600 rounded-lg">ADD To Cart</button>
         <button
        onClick={() => setIsFavorite(!isFavorite)}
        className="mt-5 ml-4"
      >
        {isFavorite ? (
          <FaHeart className="text-3xl text-red-600" />
        ) : (
          <FaRegHeart className="text-3xl text-blue-600" />
        )}
      </button>

        </div>
      </div>
    </div>
  );
};

export default Card;
