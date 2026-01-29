/* eslint-disable react-hooks/exhaustive-deps */
import { useProducts } from "../context/ProductContext";
import { useEffect, useState } from "react";

// My stayls
import style from "./ProductPage.module.css";

// My Components
import Card from "../components/Card";
import Loader from "../components/Loader";

// My Functions
import {
  filterProducts,
  getInitialQuery,
  searchProducts,
} from "../helper/helper";
// My Params
import { useSearchParams } from "react-router-dom";
import SideBar from "../components/SideBar";
import Search from "../components/Search";

function ProductsPage() {
  // My Hoks
  const products = useProducts();
  const [displayed, setDisplayed] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();

  // My UseEffects
  useEffect(() => {
    setDisplayed(products);

    setQuery(getInitialQuery(searchParams));
  }, [products]);

  useEffect(() => {
    setSearchParams(query);
    setSearch(query.search || "");
    let finalProducts = searchProducts(products, query.search);
    finalProducts = filterProducts(finalProducts, query.category);
    setDisplayed(finalProducts);
  }, [query]);

  return (
    <>
      <Search search={search} setSearch={setSearch} setQuery={setQuery} />
      <div className={style.continer}>
        <div className={style.product}>
          {!displayed.length && <Loader />}
          {displayed.map((p) => (
            <Card key={p.id} data={p} />
          ))}
        </div>
        <SideBar query={query} setQuery={setQuery} />
      </div>
    </>
  );
}

export default ProductsPage;
