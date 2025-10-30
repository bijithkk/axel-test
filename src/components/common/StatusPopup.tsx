import { useEffect } from "react";
import styles from "./StatusPopup.module.scss";
import { FiPlusCircle } from "react-icons/fi";

interface StatusPopupProps {
  position: { x: number; y: number } | null;
  onClose: () => void;
  onSelectStatus: (status: string) => void;
}

const STATUS_OPTIONS = ["Active", "Inactive", "Busy", "Away", "Terminated"];

const StatusPopup = ({
  position,
  onClose,
  onSelectStatus,
}: StatusPopupProps) => {
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const popup = document.getElementById("status-popup");
      if (popup && !popup.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [onClose]);

  if (!position) return null;

  return (
    <div
      id="status-popup"
      className={styles.statusPopup}
      style={{
        top: position.y + 25,
        left: position.x,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* 🔹 Heading */}
      <div className={styles.header}>
        <span>Find Status</span>
      </div>
      
      {STATUS_OPTIONS.map((status) => (
        <div
          key={status}
          className={styles.statusOption}
          onClick={() => onSelectStatus(status)}
        >
          {status}
        </div>
      ))}

      <div className={styles.divider}></div>

      <div className={styles.addStatus}>
        <FiPlusCircle className={styles.addIcon} />
        Add New Status
      </div>

    </div>
  );
};

export default StatusPopup;
