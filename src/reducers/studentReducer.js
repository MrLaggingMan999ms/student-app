const studentReducer = (state, action) => {
  console.log("Reducer action:", action);

  switch (action.type) {
    case "FETCH":
      return {
        ...state,
        students: action.payload, 
        data: action.payload,
        isLoading: false,
        isError: false,
      };

    case "LOADING":
      return { ...state, isLoading: true, isError: false };

    case "ERROR":
      return { ...state, isLoading: false, isError: true };

    case "ADD_STUDENT":
      return {
        ...state,
        students: [...state.students, action.payload],
        data: [...state.data, action.payload],
        isLoading: false,
      };

    case "DELETE_STUDENT":
      return {
        ...state,
        students: state.students.filter(
          (st) => st._id !== action.payload._id
        ),
        data: state.data.filter(
          (st) => st._id !== action.payload._id
        ),
      };

   case "FILTER":
      const filterStudents = state.students.filter((st) => {
        if (action.payload.course === "all") return true;
        return st.course.toLowerCase() === action.payload.course.toLowerCase();
      });

      return {
        ...state,
        data: filterStudents,
      };

    default:
      return state;
  }
};

export default studentReducer;