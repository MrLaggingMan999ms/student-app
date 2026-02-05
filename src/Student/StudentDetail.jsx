import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useStudent from "../hooks/useStudent";
import styles from "./studentDetail.module.css";

const StudentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useStudent();
  const [student, setStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchStudentDetail = async () => {
      try {
        setIsLoading(true);
        if (state.data && state.data.length > 0) {
          const existingStudent = state.data.find(
            (st) => st.StudentId === id || st._id === id || st.id === id
          );
          if (existingStudent) {
            setStudent(existingStudent);
            setIsLoading(false);
            return;
          }
        }

        const res = await fetch(
          `https://student-api-brown.vercel.app/students/${id}`
        );
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();

        if (data.student) setStudent(data.student);
        else if (data.data) setStudent(data.data);
        else setStudent(data);

        setIsLoading(false);
      } catch (error) {
        console.error("Fetch error:", error);
        setIsError(true);
        setIsLoading(false);
      }
    };
    fetchStudentDetail();
  }, [id, state.data]);

  const handleGoBack = () => {
    if (window.history.length > 2) navigate(-1);
    else navigate("/");
  };

  if (isLoading)
    return <div className={styles.loading}>Loading student details...</div>;

  if (isError)
    return (
      <div className={styles.error}>
        Error loading student details
        <button onClick={handleGoBack} className={styles.backLink}>
          Go Back
        </button>
      </div>
    );

  if (!student)
    return (
      <div className={styles.notFound}>
        Student not found
        <button onClick={handleGoBack} className={styles.backLink}>
          Go Back
        </button>
      </div>
    );

  return (
    <div className={styles.container}>
      <button onClick={handleGoBack} className={styles.backLink}>
        &larr; Back
      </button>

      <div className={styles.detailCard}>
        <div className={styles.header}>
          <img
            src={student.imageUrl || "/default-avatar.png"}
            alt={student.name}
            className={styles.studentImage}
            onError={(e) => (e.target.src = "/default-avatar.png")}
          />
          <div className={styles.info}>
            <h1 className={styles.name}>{student.name || "Unknown Name"}</h1>
            <p className={styles.id}>
              Student ID: {student.StudentId || student.id || id}
            </p>
            <p className={styles.course}>
              Course: {student.course || "Not specified"}
            </p>
          </div>
        </div>

        <div className={styles.details}>
          <h2>Student Information</h2>
          <div className={styles.detailGrid}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Age:</span>
              <span className={styles.detailValue}>
                {student.age || "Not provided"}
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Gender:</span>
              <span className={styles.detailValue}>
                {student.gender || "Not provided"}
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Phone:</span>
              <span className={styles.detailValue}>
                {student.phone || "Not provided"}
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Email:</span>
              <span className={styles.detailValue}>
                {student.email || "Not provided"}
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Address:</span>
              <span className={styles.detailValue}>
                {student.address || "Not provided"}
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Section/Time:</span>
              <span className={styles.detailValue}>
                {student.section || "Not provided"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
