import StudentCard from "./components/StudentCard";
import DashboardHeader from "./components/DashboardHeader";
import "./styles/main.css";

function App() {
  const students = [
    {
      name: "Khalid",
      id: "1",
      major: "Computer Science",
      gpa: 3.85,
      avatar: "https://api.dicebear.com/7.x/lorelei/svg?seed=David",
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
      courses: [
        { courseName: "Statistics", color: "#9b59b6" },
        { courseName: "Calculus", color: "#e74c3c" },
      ],
    },
    {
      name: "Nahid",
      id: "3",
      major: "Physics",
      gpa: 3.9,
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=Alice",
      courses: [
        { courseName: "Quantum", color: "#2ecc71" },
        { courseName: "Thermodynamics", color: "#e67e22" },
      ],
    },
    {
      name: "zahid",
      id: "4",
      major: "Engineering",
      gpa: 3.6,
      avatar: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=Sara",
      courses: [
        { courseName: "Mechanics", color: "#1abc9c" },
        { courseName: "Design", color: "#34495e" },
      ],
    },
  ];

  return (
    <div>
      <DashboardHeader />

      <div className="container">
        {students.map((student, index) => (
          <StudentCard key={index} {...student} />
        ))}
      </div>
    </div>
  );
}

export default App;
