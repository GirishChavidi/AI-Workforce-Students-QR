import { createContext, useContext, useEffect, useState } from "react";
import { fetchStudent } from "../api/studentApi";

const StudentContext = createContext(null);

export const StudentProvider = ({ token, children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) return;

    const loadStudent = async () => {
      try {
        setLoading(true);
        const result = await fetchStudent(token);
        setData(result);
      } catch (err) {
        setError("Failed to load student");
      } finally {
        setLoading(false);
      }
    };

    loadStudent();
  }, [token]);

  return (
    <StudentContext.Provider value={{ data, loading, error }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudentContext = () => useContext(StudentContext);
