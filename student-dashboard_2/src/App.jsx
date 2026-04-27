import { useState, useEffect } from "react";
import StudentCard from "./components/StudentCard";
import DashboardHeader from "./components/DashboardHeader";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import "./styles/main.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [sortType, setSortType] = useState("default");

  useEffect(() => {
    setTimeout(() => {
      setStudents([
        {
          name: "Khalid",
          id: "1",
          major: "Computer Science",
          gpa: 3.85,
          avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Alice",
          courses: [
            { courseName: "React", color: "#61dafb" },
            { courseName: "Algorithms", color: "#f39c12" },
          ],
        },
        {
          name: "Dip",
          id: "2",
          major: "Mathematics",
          gpa: 3.9,
          avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Bob",
          courses: [{ courseName: "Statistics", color: "#9b59b6" }],
        },
        {
          name: "Zahid",
          id: "3",
          major: "Physics",
          gpa: 3.9,
          avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=Sara",
          courses: [{ courseName: "Quantum", color: "#2ecc71" }],
        },
        {
          name: "Nahid",
          id: "4",
          major: "EEE",
          gpa: 3.6,
          avatar: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=David",
          courses: [{ courseName: "Mechanics", color: "#e67e22" }],
        },
      ]);
      setLoading(false);
    }, 1500);
  }, []);

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.major.toLowerCase().includes(search.toLowerCase()),
  );

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortType === "name") return a.name.localeCompare(b.name);
    if (sortType === "gpa") return b.gpa - a.gpa;
    return 0;
  });

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id],
    );
  };

  useEffect(() => {
    document.title = `Dashboard — ${filteredStudents.length} Students`;
  }, [filteredStudents]);

  if (loading) return <h2 className="loading">Loading students...</h2>;

  return (
    <div>
      <DashboardHeader totalFavorites={favorites.length} />

      <SearchBar search={search} setSearch={setSearch} />
      <SortControls setSortType={setSortType} />

      <div className="container">
        {sortedStudents.map((student) => (
          <StudentCard
            key={student.id}
            {...student}
            isFavorite={favorites.includes(student.id)}
            onToggleFavorite={() => toggleFavorite(student.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
