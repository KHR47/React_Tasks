function CourseTag({ courseName, color }) {
  return (
    <span className="tag" style={{ backgroundColor: color }}>
      {courseName}
    </span>
  );
}

export default CourseTag;
