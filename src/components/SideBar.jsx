import { FaListUl } from "react-icons/fa";

import { createQueryObject } from "../helper/helper";

import style from "./SideBar.module.css";
// My lists
import { categoryss } from "../constants/list";

function SideBar({ setQuery,query }) {
  const categoryHandler = (event) => {
    const { tagName } = event.target;
    const category = event.target.innerText.toLowerCase();

    if (tagName != "LI") return;
    setQuery((query) => createQueryObject(query, { category }));
  };

  return (
    <div className={style.sidebar}>
      <div>
        <FaListUl />
        <p>Categories</p>
      </div>
      <ul onClick={categoryHandler}>
        {categoryss.map((item) => (
          <li key={item.id} className={query.category==item.titel.toLowerCase()?style.selected:null}>{item.titel}</li>
        ))}
      </ul>
    </div>
  );
}

export default SideBar;
