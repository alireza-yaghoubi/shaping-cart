import { createQueryObject } from "../helper/helper";
// Icons
import { ImSearch } from "react-icons/im";

// Styles
import style from "./Search.module.css"

function Search({ search,setQuery ,setSearch}) {
  // My Function
  function searchHandler() {
    setQuery((query) => createQueryObject(query, { search }));
  }

  return (
    <div className={style.Search}>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase().trim())}
      />
      <button onClick={searchHandler}>
        <ImSearch />
      </button>
    </div>
  );
}

export default Search;
