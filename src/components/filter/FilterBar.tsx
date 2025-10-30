import styles from "./FilterBar.module.scss";
import { CiFilter } from "react-icons/ci";

const FilterBar = () => {
  return (
    <div className={styles.filterBar}>
      <div className={styles.filterGroup}>
        <CiFilter size={20} className={styles.icon} />
        <select>
          <option value="">Filter</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;