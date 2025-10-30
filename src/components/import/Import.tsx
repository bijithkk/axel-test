import styles from "./Import.module.scss"
import { FaFileImport } from "react-icons/fa6";

const Import = () => {
  return (
    <div className={styles.sortContainer}>
      <FaFileImport size={20} className={styles.icon} />
      <span className={styles.text}>Import</span>
    </div>
  )
}

export default Import
