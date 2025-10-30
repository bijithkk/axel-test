import styles from "./DataTable.module.scss";
import { RiDeleteBinLine } from "react-icons/ri";
import { LuPen } from "react-icons/lu";
import userImg from "../../assets/images/img.png";
import { useState } from "react";
import Pagination from "../pagination/Pagination";

const DataTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;
  const data = [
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
  ];

  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>
              <input type="checkbox" /> Name
            </th>
            <th>Status</th> 
            <th>Role</th>
            <th>Email Address</th>
            <th>Team</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>
                <div className={styles.userInfo}>
                  <input type="checkbox" />
                  <img
                    src={item.profilePic}
                    alt={item.name}
                    className={styles.avatar}
                  />
                  <div className={styles.userDetails}>
                    <p className={styles.userName}>{item.name}</p>
                    <p className={styles.userEmail}>{item.email}</p>
                  </div>
                </div>
              </td>
              <td>
                <div className={styles.statusContainer}>
                  {(Array.isArray(item.status)
                    ? item.status
                    : [item.status]
                  ).map((st) => (
                    <span
                      key={st}
                      className={`${styles.status} ${
                        st === "Active"
                          ? styles.active
                          : st === "Inactive"
                          ? styles.inactive
                          : st === "On Leave"
                          ? styles.onleave
                          : st === "Busy"
                          ? styles.busy
                          : st === "Away"
                          ? styles.away
                          : st === "Terminated"
                          ? styles.terminated
                          : styles.donotdisturb
                      }`}
                    >
                      {st}
                    </span>
                  ))}
                </div>
              </td>
              <td>{item.role}</td>
              <td>{item.email}</td>
              {/* <td>{item.team}</td> */}
              <td>
                <div className={styles.teamContainer}>
                  {(Array.isArray(item.team) ? item.team : [item.team]).map(
                    (team) => (
                      <span
                        key={team}
                        className={`${styles.teamBadge} ${
                          team === "Design"
                            ? styles.design
                            : team === "Product"
                            ? styles.product
                            : team === "Marketing"
                            ? styles.marketing
                            : ""
                        }`}
                      >
                        {team}
                      </span>
                    )
                  )}
                </div>
              </td>
              <td>
                <RiDeleteBinLine />&nbsp;&nbsp;
                <LuPen />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default DataTable;
