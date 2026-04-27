import { createContext, useState, useEffect } from "react";

export const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("students"));
    if (saved) setStudents(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: student.id || Date.now().toString(),
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((s) => String(s.id) !== String(id)));
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  return (
    <StudentContext.Provider
      value={{ students, addStudent, removeStudent, favorites, toggleFavorite }}
    >
      {children}
    </StudentContext.Provider>
  );
}
