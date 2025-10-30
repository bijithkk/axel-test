import styles from "./SearchBar.module.scss";
import { IoIosSearch } from "react-icons/io";

const SearchBar = () => {
  return (
    <div className={styles.searchBar}>
      <IoIosSearch className={styles.icon} />
      <input
        type="text"
        placeholder="Search..."
        className={styles.input}
      />
    </div>
  );
};

export default SearchBar;
