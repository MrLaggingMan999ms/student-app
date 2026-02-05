import { memo } from "react";
import { useNavigate } from "react-router-dom";
import useStudent from "../hooks/useStudent";
import StudentCard from "./StudentCard";
import { OrbitProgress } from "react-loading-indicators";

const StudentList = () => {
  console.log("render student list");
  const { dispatch, state } = useStudent();
  const navigate = useNavigate();

  const handleSelectChange = (e) => {
    console.log(e.target.value);
    dispatch({ type: "FILTER", payload: { course: e.target.value } });
  };

  const handleAddStudent = () => {
    navigate("/entry");
  };

  if (state.isLoading)
    return (
      <div className="text-center mt-10">
        <OrbitProgress
          variant="disc"
          color="#000000"
          size="medium"
          text=""
          textColor=""
        />
      </div>
    );
  if (state.isError)
    return (
      <div className="text-center mt-10 text-red-500">
        Error loading students
      </div>
    );

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Student List</h1>
        <button
          onClick={handleAddStudent}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Add Student
        </button>
      </div>

      <div className="mb-4">
        <select
          onChange={handleSelectChange}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All</option>
          <option value="ICT">ICT</option>
          <option value="CS">CS</option>
        </select>
      </div>

      <div className="flex gap-4 flex-wrap mt-4">
        {state.data && state.data.length > 0 ? (
          state.data.map((st) => (
            <div key={st._id} className="w-[400px]">
              <StudentCard student={st} />
            </div>
          ))
        ) : (
          <div className="text-gray-500">No Data</div>
        )}
      </div>
    </div>
  );
};

export default memo(StudentList);
