import BasketCard from "../components/BasketCard";
import BasketSidebar from "../components/BasketSidebar";
import { useCart } from "../context/CartContext";

import style from "./CheckoutPage.module.css";

function CheckoutPage() {
  const [state, dispatch] = useCart();
  const clickHandler = (type, payload) => dispatch({ type, payload });
  if (!state.itemsCounter) {
    return (
      <div className={style.container}>
        <p>Empty</p>
      </div>
    );
  }
  return (
    <div className={style.container}>
      <BasketSidebar state={state} clickHandler={clickHandler} />
      <div className={style.products}>
        {state.selectedItems.map((product) => (
          <BasketCard
            key={product.id}
            clickHandler={clickHandler}
            data={product}
          />
        ))}
      </div>
    </div>
  );
}

export default CheckoutPage;
