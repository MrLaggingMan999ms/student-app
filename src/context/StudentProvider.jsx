import { createContext, useEffect, useReducer } from "react";
import studentReducer from "../reducers/studentReducer";

// eslint-disable-next-line react-refresh/only-export-components
export const StudentContext = createContext(null);

const initStudent = {
  data: [],
  isLoading: false,
  isError: false,
  students: [],
};

const StudentProvider = ({ children }) => {
  const [state, dispatch] = useReducer(studentReducer, initStudent);

  const fetchStudent = async (signal) => {
    try {
      dispatch({ type: "LOADING" });

      const res = await fetch("https://student-api-brown.vercel.app/students", {
        method: "GET",
        signal,
      });

      if (!res.ok) throw new Error("Failed to fetch students");

      const data = await res.json();
      console.log("Fetched:", data);

      const students = Array.isArray(data)
        ? data
        : data.students
        ? data.students
        : [data];

      dispatch({ type: "FETCH", payload: students });
    } catch (error) {
      if (error.name === "AbortError") {
        console.log("Fetch aborted");
      } else {
        console.error("Fetch error:", error);
        dispatch({ type: "ERROR" });
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchStudent(controller.signal);

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <StudentContext.Provider value={{ state, dispatch }}>
      {children}
    </StudentContext.Provider>
  );
};

export default StudentProvider;