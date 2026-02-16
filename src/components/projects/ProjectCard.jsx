import { useNavigate, useParams } from "react-router-dom";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }) {
  const navigate = useNavigate();
  const { token } = useParams();

  const handleView = () => {
    navigate(`/verify/${token}/project/${project.project_number}`, {
      state: project,
    });
  };

  return (
    <div className={styles.card}>
      <div>
        <h3>{project.title}</h3>
        <p className={styles.role}>{project.role}</p>
      </div>

      <button onClick={handleView} className={styles.button}>
        View Details
      </button>
    </div>
  );
}
