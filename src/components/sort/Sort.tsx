import styles from "./Sort.module.scss";
import { HiArrowsUpDown } from "react-icons/hi2"; 

const Sort = () => {
  return (
    <div className={styles.sortContainer}>
      <HiArrowsUpDown size={20} className={styles.icon} />
      <span className={styles.text}>Sort</span>
    </div>
  );
};

export default Sort;
