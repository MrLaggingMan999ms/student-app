import React, { useRef, useState } from "react";
import StudentFormFields from "./StudentFormFields";
import { useNavigate } from "react-router-dom";

const StudentForm = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [section, setSection] = useState("");
  const [customSection, setCustomSection] = useState("");
  const navigate = useNavigate();

  const refName = useRef(null);
  const refAge = useRef(null);
  const refGender = useRef(null);
  const refPhone = useRef(null);
  const refAddress = useRef(null);
  const refEmail = useRef(null);
  const refCourse = useRef(null);
  const refSection = useRef(null);
  const refImageUrl = useRef(null);

  const refs = {
    refName,
    refAge,
    refGender,
    refPhone,
    refAddress,
    refEmail,
    refCourse,
    refSection,
    refImageUrl,
  };

  const frmReset = () => {
    refName.current.value = "";
    refAge.current.value = "";
    refGender.current.value = "";
    refPhone.current.value = "";
    refAddress.current.value = "";
    refEmail.current.value = "";
    refCourse.current.value = "0";
    refSection.current.value = "";
    refImageUrl.current.value = "";
    setSection("");
    setCustomSection("");
  };

  const timeSlots = [
    "8:30-10:00",
    "10:00-11:30",
    "11:30-1:00",
    "1:00-2:30",
    "2:30-4:00",
    "Other",
  ];

  const createStudent = async (newStudent) => {
    try {
      const res = await fetch(
        "https://student-api-brown.vercel.app/students",
        {
          method: "POST",
          body: JSON.stringify(newStudent),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.ok) {
        const data = await res.json();
        return data.student;
      }
      return null;
    } catch (error) {
      alert(error.message);
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsCreating(true);

    const newStudent = {
      name: refName.current.value,
      age: refAge.current.value,
      gender: refGender.current.value,
      phone: refPhone.current.value,
      address: refAddress.current.value,
      email: refEmail.current.value,
      course: refCourse.current.value,
      section: section === "Other" ? customSection : section,
      imageUrl: refImageUrl.current.value,
    };

    if (Object.values(newStudent).some(value => !value)) {
      alert("All fields are required!");
      setIsCreating(false);
      return;
    }

    try {
      await createStudent(newStudent);
      alert("Student registered successfully!");
      frmReset();
      navigate("/main");
      window.location.reload();
    } catch (err) {
      console.error("Error saving student:", err);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg border px-8 py-10 my-10 rounded-lg border-slate-300">
      <h2 className="text-2xl font-bold mb-2 text-slate-800">
        Student Registration
      </h2>
      <p className="mb-6 text-slate-500">
        Fill in the details below to register a new student.
      </p>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <StudentFormFields
          refs={refs}
          section={section}
          setSection={setSection}
          customSection={customSection}
          setCustomSection={setCustomSection}
          timeSlots={timeSlots}
        />

        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg mt-4 transition"
            disabled={isCreating}
          >
            {isCreating ? "Processing..." : "Register"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;