import { Link } from "react-router-dom";

import { PiShoppingCartBold } from "react-icons/pi";
import { useCart } from "../context/CartContext";

import style from "./Layout.module.css";

function Layout({ children }) {
  const [state] = useCart();
  return (
    <>
      <header className={style.header}>
        <Link to="/products">ShapingCart</Link>
        <Link to="/checkout">
          <div>
            <PiShoppingCartBold />
            {!!state.itemsCounter && <span>{state.itemsCounter}</span>}
          </div>
        </Link>
      </header>
      {children}
      <footer className={style.footer}>
        <p>Developed by AliReza with ❤️</p>
      </footer>
    </>
  );
}

export default Layout;
