import { FadeLoader } from "react-spinners";
import style from "./Loader.module.css"
function Loader() {
  return (
    <div className={style.loader}>
      <FadeLoader color="#fe5d42" />
    </div>
  );
}

export default Loader;
