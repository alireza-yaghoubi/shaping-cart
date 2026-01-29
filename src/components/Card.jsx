import { Link } from "react-router-dom";

// Icons
import { TbListDetails } from "react-icons/tb";
import { TbShoppingBagCheck } from "react-icons/tb";
import { MdDeleteOutline } from "react-icons/md";

// Helpers
import { productQuantity, ShortenText } from "../helper/helper";

// My Castom Hokes
import { useCart } from "../context/CartContext";

// Style
import style from "./Card.module.css";

function Card({ data }) {
  const { id, title, image, price } = data;

  const [state, dispatch] = useCart();

  const quantity = productQuantity(state, id);
  console.log(quantity);

  const clickHandler = (type) => {
    dispatch({ type, payload: data });
  };

  return (
    <div className={style.card}>
      <img src={image} alt={title} />
      <h3>{ShortenText(title)}</h3>
      <p>${price}</p>
      <div className={style.actions}>
        <Link to={`/products/${id}`}>
          <TbListDetails />
        </Link>
        <div>
          {/* Delete Button */}
          {quantity == 1 && (
            <button onClick={() => clickHandler("REMOVE_ITEM")}>
              <MdDeleteOutline />
            </button>
          )}

          {/* Button Decrease */}

          {quantity > 1 && (
            <button onClick={() => clickHandler("DECREASE")}>-</button>
          )}

          {/* Coust Items */}
          {!!quantity && <span>{quantity}</span>}

          {/* Add and Increase for cart */}
          {quantity == 0 ? (
            <button onClick={() => clickHandler("ADD_ITEM")}>
              <TbShoppingBagCheck />
            </button>
          ) : (
            <button onClick={() => clickHandler("INCREASE")}>+</button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Card;
