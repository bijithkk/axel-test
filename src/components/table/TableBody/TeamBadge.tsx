import styles from "../DataTable.module.scss";

interface TeamBadgeProps {
  team: string;
}

const TeamBadge = ({ team }: TeamBadgeProps) => {
  const getTeamClass = (team: string) => {
    switch (team) {
      case "Design": return styles.design;
      case "Product": return styles.product;
      case "Marketing": return styles.marketing;
      default: return "";
    }
  };

  return <span className={`${styles.teamBadge} ${getTeamClass(team)}`}>{team}</span>;
};

export default TeamBadge;
