import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

function StudentCard({
  name,
  id,
  major,
  gpa,
  avatar,
  courses,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <div className="card">
      <img src={avatar} alt={name} className="avatar" />

      <h2>{name}</h2>
      <p>ID: {id}</p>
      <p>Major: {major}</p>

      <StatBadge label="GPA" value={gpa} />

      <button className="fav-btn" onClick={onToggleFavorite}>
        {isFavorite ? "★ Favorite" : "☆ Add Favorite"}
      </button>

      <div className="courses">
        {courses.map((course, index) => (
          <CourseTag key={index} {...course} />
        ))}
      </div>
    </div>
  );
}

export default StudentCard;
