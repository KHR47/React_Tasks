import { useContext } from "react";
import { StudentContext } from "./context/StudentContext";
import DashboardHeader from "./components/DashboardHeader";
import AddStudentForm from "./components/AddStudentForm";
import StudentCard from "./components/StudentCard";
import "./styles/main.css";

function App() {
  const { students } = useContext(StudentContext);

  return (
    <div>
      <DashboardHeader />
      <AddStudentForm />

      <div className="container">
        {students.map((student) => (
          <StudentCard key={student.id} {...student} />
        ))}
      </div>
    </div>
  );
}

export default App;
