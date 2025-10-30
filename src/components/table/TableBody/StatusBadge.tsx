import styles from "../DataTable.module.scss";

interface StatusBadgeProps {
  status: string;
  onClick?: (e: React.MouseEvent) => void;
}

const StatusBadge = ({ status, onClick }: StatusBadgeProps) => {
  const getStatusClass = (st: string) => {
    switch (st) {
      case "Active": return styles.active;
      case "Inactive": return styles.inactive;
      case "Busy": return styles.busy;
      case "Away": return styles.away;
      case "Terminated": return styles.terminated;
      case "On Leave": return styles.onleave;
      default: return styles.donotdisturb;
    }
  };

  return (
    <span className={`${styles.status} ${getStatusClass(status)}`} onClick={onClick}>
      {status}
    </span>
  );
};

export default StatusBadge;
