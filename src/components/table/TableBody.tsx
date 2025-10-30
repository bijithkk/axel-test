// import styles from "./DataTable.module.scss";
// import { RiDeleteBinLine } from "react-icons/ri";
// import { LuPen } from "react-icons/lu";
import StatusPopup from "../common/StatusPopup";
import { useState } from "react";
import UserRow from "./TableBody/UserRow";

interface User {
  id: number;
  name: string;
  profilePic: string;
  status: string[] | string;
  role: string;
  email: string;
  team: string[] | string;
}

interface TableBodyProps {
  data: User[];
  selectedRows: number[];
  onSelectRow: (id: number) => void;
  onStatusChange: (userId: number, status: string, statusIndex: number) => void;
}

const TableBody = ({
  data,
  selectedRows,
  onSelectRow,
  onStatusChange,
}: TableBodyProps) => {
  const [popupPosition, setPopupPosition] = useState<{
    x: number;
    y: number; 
  } | null>(null);
  const [activeUserId, setActiveUserId] = useState<number | null>(null);
  const [activeStatusIndex, setActiveStatusIndex] = useState<number | null>(
    null
  );

  const handleStatusClick = (
    event: React.MouseEvent,
    userId: number,
    statusIndex: number
  ) => {
    event.stopPropagation();
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();

    const x = rect.left + window.scrollX;
  const y = rect.top + window.scrollY;

    setTimeout(() => {
      setPopupPosition({ x,y });
      setActiveUserId(userId);
      setActiveStatusIndex(statusIndex);
    }, 0);
  };

  const handleClosePopup = () => {
    setPopupPosition(null);
    setActiveUserId(null);
  };

  const handleSelectStatus = (status: string) => {
    if (activeUserId !== null && activeStatusIndex !== null) {
      onStatusChange(activeUserId, status, activeStatusIndex);
    }
    handleClosePopup();
  };
  return (
    <>
      <tbody>
        {data.map((user) => (
          <UserRow
            key={user.id}
            user={user}
            selected={selectedRows.includes(user.id)}
            onSelect={() => onSelectRow(user.id)}
            onStatusClick={(e, idx) => handleStatusClick(e, user.id, idx)}
          />
        ))}
      </tbody>
      {popupPosition && (
        <StatusPopup
          position={popupPosition}
          onClose={handleClosePopup}
          onSelectStatus={handleSelectStatus}
        />
      )}
    </>
  );
};

export default TableBody;
