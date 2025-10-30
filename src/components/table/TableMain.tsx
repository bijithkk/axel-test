import { useState } from "react";
import userImg from "../../assets/images/img.png";
import styles from "./DataTable.module.scss";
import TableBody from "./TableBody";
import TableHeader from "./TableHeader";
import Pagination from "../pagination/Pagination";

const TableMain = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const totalPages = 10;
  const [data, setData] = useState([
    {
      id: 1,
      name: "John Doe",
      profilePic: userImg,
      status: ["Active", "Busy"],
      role: "Developer",
      email: "john@example.com",
      team: ["Design", "Product", "Marketing"],
    },
    {
      id: 2,
      name: "Sarah Miller",
      profilePic: userImg,
      status: ["Active", "Inactive"],
      role: "Designer",
      email: "sarah@example.com",
      team: ["Design", "Product", "Marketing"],
    },
    {
      id: 3,
      profilePic: userImg,
      name: "Michael Johnson",
      status: ["Active", "Busy"],
      role: "Manager",
      email: "michael@example.com",
      team: ["Design", "Product", "Marketing"],
    },
    {
      id: 4,
      profilePic: userImg,
      name: "Priya Singh",
      status: ["Active", "Busy"],
      role: "Developer",
      email: "priya@example.com",
      team: ["Design", "Product", "Marketing"],
    },
    {
      id: 5,
      profilePic: userImg,
      name: "David Lee",
      status: ["Active", "On Leave"],
      role: "Tester",
      email: "david@example.com",
      team: ["Design", "Product", "Marketing"],
    },
    {
      id: 6,
      profilePic: userImg,
      name: "Emily Brown",
      status: ["Active", "Busy"],
      role: "Developer",
      email: "emily@example.com",
      team: ["Design", "Product", "Marketing"],
    },
    {
      id: 7,
      profilePic: userImg,
      name: "Ravi Kumar",
      status: "Inactive",
      role: "Designer",
      email: "ravi@example.com",
      team: ["Design", "Product", "Marketing"],
    },
    {
      id: 8,
      profilePic: userImg,
      name: "Olivia Taylor",
      status: "Active",
      role: "Manager",
      email: "olivia@example.com",
      team: ["Design", "Product", "Marketing"],
    },
    {
      id: 9,
      profilePic: userImg,
      name: "Noah Wilson",
      status: "Active",
      role: "Developer",
      email: "noah@example.com",
      team: ["Design", "Product", "Marketing"],
    },
    {
      id: 10,
      profilePic: userImg,
      name: "Sophia Davis",
      status: "Inactive",
      role: "Tester",
      email: "sophia@example.com",
      team: ["Design", "Product", "Marketing"],
    },
  ]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(data.map((d) => d.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (id: number) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((row) => row !== id) : [...prev, id]
    );
  };

const handleStatusChange = (userId: number, newStatus: string, statusIndex: number) => {
  setData((prevData) =>
    prevData.map((user) => {
      if (user.id === userId) {
        const currentStatus = Array.isArray(user.status)
          ? [...user.status]
          : [user.status];

        
        currentStatus[statusIndex] = newStatus;

        return { ...user, status: currentStatus };
      }
      return user;
    })
  );
};

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <TableHeader
          allSelected={selectedRows.length === data.length}
          onSelectAll={handleSelectAll}
        />
        <TableBody
          data={data}
          selectedRows={selectedRows}
          onSelectRow={handleSelectRow}
          onStatusChange={handleStatusChange}
        />
      </table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default TableMain;
