
interface TableHeaderProps {
  allSelected: boolean;
  onSelectAll: (checked: boolean) => void;
}

const TableHeader = ({ allSelected, onSelectAll }: TableHeaderProps) => {
  return (
    <thead>
      <tr>
        <th>
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) => onSelectAll(e.target.checked)}
          />
          Name
        </th>
        <th>Status</th>
        <th>Role</th>
        <th>Email Address</th>
        <th>Team</th>
        <th></th>
      </tr>
    </thead>
  );
};

export default TableHeader;
