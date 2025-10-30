import Navbar from "../../components/common/NavBar";
import SearchBar from "../../components/search/SearchBar";
import FilterBar from "../../components/filter/FilterBar";
import Import from "../../components/import/Import";
import Sort from "../../components/sort/Sort";
import Export from "../../components/export/Export";
// import DataTable from "../../components/table/DataTable";
import TableMain from "../../components/table/TableMain";
// import Pagination from "../../components/common/Pagination/Pagination";
import styles from "./Dashboard.module.scss";

const Dashboard = () => {
  return (
    <div className={styles.dashboard}>
      <Navbar />
      <div className={styles.controls}>
        <SearchBar />
        <FilterBar />
        <Sort/>
        <Import/>
        <Export/>
      </div>
      <TableMain />
      {/* <Pagination /> */}
    </div>
  );
};

export default Dashboard;
