import { useState } from "react";
import { useStudentContext } from "../context/StudentContext";
import ProjectCard from "../components/projects/ProjectCard";
import CertificateModal from "../components/certificates/CertificateModal";
import styles from "./Verify.module.css";

export default function Verify() {
  const { data, loading, error } = useStudentContext();
  const [showCert, setShowCert] = useState(false);

  if (loading) {
    return (
      <div className={styles.loader}>
        <div className={styles.spinner}></div>
        <p>Loading student profile...</p>
      </div>
    );
  }

  if (error || !data) {
    return <div className={styles.loader}>Failed to load</div>;
  }

  return (
    <div className={styles.page}>

     
      <div className={styles.hero}>
        <span className={styles.badge}>
          ✔ Verified by AI.WORKFORCE Experience Centre
        </span>

        <h1>{data.student_name}</h1>
        <p>{data.student_id}</p>
      </div>

     
      <div className={styles.profileCard}>
        <img
          src={data.photo_url}
          alt={data.student_name}
          className={styles.profileImage}
        />

        <div className={styles.profileInfo}>
          <div>
            <strong>Name</strong>
            <span>{data.student_name}</span>
          </div>
          
          <div>
            <strong>Attendance</strong>
            <span>{data.attendance}</span>
          </div>
          <div>
            <strong>Grade</strong>
            <span>{data.grade}</span>
          </div>
          <div>
            <strong>Issue Date</strong>
            <span>{data.issue_date}</span>
          </div>
        </div>
      </div>

      <div className={styles.projects}>
        <h2>Projects</h2>

        {data.projects?.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </div>

     
      {data.certificate_url && (
        <div className={styles.centerButton}>
          <button
            className={styles.certificateBtn}
            onClick={() => setShowCert(true)}
          >
            View Certificates
          </button>
        </div>
      )}

      {showCert && (
        <CertificateModal
          certificates={[data.certificate_url]}
          onClose={() => setShowCert(false)}
        />
      )}
    </div>
  );
}
