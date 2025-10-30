import { RiDeleteBinLine } from "react-icons/ri";
import { LuPen } from "react-icons/lu";
import StatusBadge from "./StatusBadge";
import TeamBadge from "./TeamBadge";
import styles from "../DataTable.module.scss";

interface UserRowProps {
  user: {
    id: number;
    name: string;
    profilePic: string;
    status: string[] | string;
    role: string;
    email: string;
    team: string[] | string;
  };
  selected: boolean;
  onSelect: () => void;
  onStatusClick: (e: React.MouseEvent, statusIndex: number) => void;
}

const UserRow = ({ user, selected, onSelect, onStatusClick }: UserRowProps) => {
  return (
    <tr>
      <td>
        <div className={styles.userInfo}>
          <input type="checkbox" checked={selected} onChange={onSelect} />
          <img src={user.profilePic} alt={user.name} className={styles.avatar} />
          <div>
            <p className={styles.userName}>{user.name}</p>
            <p className={styles.userEmail}>{user.email}</p>
          </div>
        </div>
      </td>

      <td>
        <div className={styles.statusContainer}>
          {(Array.isArray(user.status) ? user.status : [user.status]).map((st, i) => (
            <StatusBadge key={st + i} status={st} onClick={(e) => onStatusClick(e, i)} />
          ))}
        </div>
      </td>

      <td>{user.role}</td>
      <td>{user.email}</td>

      <td>
        <div className={styles.teamContainer}>
          {(Array.isArray(user.team) ? user.team : [user.team]).map((t) => (
            <TeamBadge key={t} team={t} />
          ))}
        </div>
      </td>

      <td>
        <RiDeleteBinLine /> &nbsp; <LuPen />
      </td>
    </tr>
  );
};

export default UserRow;
