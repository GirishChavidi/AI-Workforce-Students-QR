import { useNavigate, useParams } from "react-router-dom";
import { useStudentContext } from "../context/StudentContext";
import styles from "./Preview.module.css";

export default function Preview() {
  const navigate = useNavigate();
  const { token } = useParams();
  const { data, loading, error } = useStudentContext();

  if (loading) {
    return (
      <div className={styles.loaderWrapper}>
        <div className={styles.rotatingLogo}>
          <img src="/ai.jpeg" alt="AI.WORKFORCE" />
        </div>
        <p>Loading student preview...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className={styles.loaderWrapper}>
        <p>Failed to load student</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>

        {/* LOGO */}
        <div className={styles.logoWrapper}>
          <img src="/ai.workforce.png" alt="AI.WORKFORCE" />
        </div>

        {/* PHOTO */}
        <img
          src={data.photo_url}
          alt={data.student_name}
          className={styles.photo}
        />

        {/* VERIFIED BADGE */}
        <div className={styles.verified}>
          <span className={styles.tick}>✔</span>
          Verified Student
        </div>

        {/* NAME + ID */}
        <h2 className={styles.name}>{data.student_name}</h2>
        <p className={styles.id}>{data.student_id}</p>

        {/* STATS */}
        <div className={styles.stats}>
          <div>
            <strong>{data.attendance}</strong>
            <span>Attendance</span>
          </div>
          <div>
            <strong>{data.grade}</strong>
            <span>Grade</span>
          </div>
          <div>
            <strong>{data.no_of_projects}</strong>
            <span>Projects</span>
          </div>
        </div>

        {/* SKILLS */}
        {Array.isArray(data.skill_set) && (
          <div className={styles.skills}>
            {data.skill_set.map((skill, index) => (
              <span
                key={index}
                className={`${styles.skill} ${styles[`skill${index % 20}`]}`}
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* BUTTONS */}
        <div className={styles.buttons}>
          <button
            className={styles.secondary}
            onClick={() => window.close()}
          >
            OK
          </button>

          <button
            className={styles.primary}
            onClick={() => navigate(`/verify/${token}`)}
          >
            View Full Profile
          </button>
        </div>

      </div>
    </div>
  );
}
