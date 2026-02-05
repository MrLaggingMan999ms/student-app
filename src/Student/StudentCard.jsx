import { memo, useState } from "react";
import cssClass from "./studentCard.module.css";
import useStudent from "../hooks/useStudent";
import { Link } from "react-router-dom";

const StudentCard = ({ student }) => {
  const { name, StudentId, course, imageUrl } = student;
  const { dispatch } = useStudent();

  const [isDeleting, setIsDeleting] = useState(false);

  const deleteStudent = async (id) => {
    try {
      const res = await fetch(
        "https://student-api-brown.vercel.app/students/" + id,
        { method: "DELETE" }
      );

      if (!res.ok) throw new Error("Delete failed");

      const data = await res.json();
      return data.student || data;
    } catch (error) {
      console.error("Delete error:", error);
      alert("Error deleting student");
      return null;
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);

    const deletedStudent = await deleteStudent(StudentId);

    if (deletedStudent && deletedStudent._id) {
      dispatch({
        type: "DELETE_STUDENT",
        payload: { _id: deletedStudent._id },
      });
    }

    setIsDeleting(false);
  };

  const UpdateName = "KMD";

  console.log("re-render StudentCard");

  return (
    <div
      className={cssClass.card}
    >
      <Link to={`/student/${StudentId}`} className={cssClass.link}>
        <div className={cssClass.header}>
          <img src={imageUrl} alt={name} className={cssClass.studentimage} />
          <div className={cssClass.info}>
            <h2 className={cssClass.name}>
              {UpdateName} - {name}
            </h2>
            <p className={cssClass.id}>Student ID: {StudentId}</p>
            <p className={cssClass.course}>Course: {course}</p>
          </div>
        </div>
      </Link>
      <button
        onClick={handleDelete}
        className={cssClass.deleteBtn}
        disabled={isDeleting}
      >
        {isDeleting ? "Processing..." : "Delete"}
      </button>
    </div>
  );
};
export default memo(StudentCard);