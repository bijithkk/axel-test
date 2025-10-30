import { FaFileExport } from "react-icons/fa6";
import styles from './Export.module.scss'

const Export = () => {
  return (
    <div className={styles.sortContainer}>
      <FaFileExport size={20} className={styles.icon} />
      <span className={styles.text}>Export</span>
    </div>
  )
}

export default Export
