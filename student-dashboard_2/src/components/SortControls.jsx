function SortControls({ setSortType }) {
  return (
    <div className="sort">
      <button onClick={() => setSortType("default")}>Default</button>
      <button onClick={() => setSortType("name")}>Sort A-Z</button>
      <button onClick={() => setSortType("gpa")}>Sort GPA</button>
    </div>
  );
}

export default SortControls;
