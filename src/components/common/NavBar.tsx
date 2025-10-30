import styles from "./Navbar.module.scss";
import { IoIosSearch } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { CiSettings } from "react-icons/ci";
import { IoIosAddCircleOutline } from "react-icons/io";
import { CiBellOn } from "react-icons/ci";

const NavBar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>Team members</div>
      <div className={styles.links}>
        <a href="#"><IoIosSearch size={20} /></a>
        <a href="#"><FaWhatsapp size={20}/></a>
        <a href="#"><CiSettings size={20}/></a>
        <a href="#"><IoIosAddCircleOutline size={20}/></a>
        <a href="#"><CiBellOn size={20}/></a>
        {/* ✅ Profile circle */}
        <div className={styles.profileCircle}>A</div>
      </div>
    </nav>
  )
}

export default NavBar
