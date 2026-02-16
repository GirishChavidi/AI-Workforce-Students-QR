import { useParams, useNavigate } from "react-router-dom";
import { useStudentContext } from "../context/StudentContext";
import styles from "./ProjectDetail.module.css";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useStudentContext();

  /* ================= LOADING (Skeleton) ================= */
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.skeletonHero}></div>

        <div className={styles.skeletonCard}></div>
        <div className={styles.skeletonCard}></div>
        <div className={styles.skeletonCard}></div>
      </div>
    );
  }

  if (error || !data) {
    return <div className={styles.center}>Failed to load project</div>;
  }

  const project = Array.isArray(data.projects)
    ? data.projects.find((p) => String(p.project_number) === id)
    : null;

  if (!project) {
    return (
      <div className={styles.center}>
        <h3>Project not found</h3>
        <button onClick={() => navigate(-1)} className={styles.backBtn}>
          ← Back
        </button>
      </div>
    );
  }

  /* ================= REAL UI ================= */
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1>{project.title}</h1>
        {project.role && <p>{project.role}</p>}
      </div>

      {/* Overview */}
      {project.overview && (
        <div className={styles.card}>
          <h3>Overview</h3>
          <p>{project.overview}</p>
        </div>
      )}

      {/* Key Features */}
      {Array.isArray(project.key_features) && (
        <div className={styles.card}>
          <h3>Key Features</h3>
          <ul>
            {project.key_features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Responsibilities */}
      {Array.isArray(project.responsibilities) && (
        <div className={styles.card}>
          <h3>Responsibilities</h3>
          <ul>
            {project.responsibilities.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Skills */}
      {Array.isArray(project.skills_demonstrated) && (
        <div className={styles.card}>
          <h3>Skills Demonstrated</h3>
          <div className={styles.tags}>
            {project.skills_demonstrated.map((s, i) => (
              <span key={i} className={styles.tag}>
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* System Architecture */}
      {Array.isArray(project.system_architecture) && (
        <div className={styles.card}>
          <h3>System Architecture</h3>
          <ul>
            {project.system_architecture.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.center}>
        <button onClick={() => navigate(-1)} className={styles.backBtn}>
          ← Back
        </button>
      </div>
    </div>
  );
}
