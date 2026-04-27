import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function StudentCard({ id, name, major, gpa }) {
  const { removeStudent, toggleFavorite, favorites } =
    useContext(StudentContext);

  return (
    <div className="card">
      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Major: {major}</p>
      <p>GPA: {gpa}</p>

      <button onClick={() => toggleFavorite(id)}>
        {favorites.includes(id) ? "★ Favorite" : "☆ Add Favorite"}
      </button>

      <button onClick={() => removeStudent(id)}>Remove</button>
    </div>
  );
}

export default StudentCard;
