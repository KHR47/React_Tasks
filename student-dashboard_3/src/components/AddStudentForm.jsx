import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function AddStudentForm() {
  const { addStudent } = useContext(StudentContext);

  const [form, setForm] = useState({
    name: "",
    id: "",
    major: "",
    gpa: "",
    courses: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    let newErrors = {};

    if (!form.name) newErrors.name = "Name required";
    if (!form.id || isNaN(form.id)) newErrors.id = "ID must be numeric";
    if (!form.major) newErrors.major = "Major required";

    const gpa = parseFloat(form.gpa);
    if (isNaN(gpa) || gpa < 0 || gpa > 4) {
      newErrors.gpa = "GPA must be between 0 and 4";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    addStudent({
      id: form.id.trim() || Date.now().toString(),
      name: form.name,
      major: form.major,
      gpa: parseFloat(form.gpa),
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${form.name}`,
      courses: form.courses
        ? form.courses.split(",").map((c) => ({
            courseName: c.trim(),
            color: "#3498db",
          }))
        : [],
    });

    setForm({ name: "", id: "", major: "", gpa: "", courses: "" });
    setErrors({});
    setSuccess(true);

    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <p className="error">{errors.name}</p>

      <input
        placeholder="ID"
        value={form.id}
        onChange={(e) => setForm({ ...form, id: e.target.value })}
      />
      <p className="error">{errors.id}</p>

      <input
        placeholder="Major"
        value={form.major}
        onChange={(e) => setForm({ ...form, major: e.target.value })}
      />
      <p className="error">{errors.major}</p>

      <input
        placeholder="GPA"
        value={form.gpa}
        onChange={(e) => setForm({ ...form, gpa: e.target.value })}
      />
      <p className="error">{errors.gpa}</p>

      <input
        placeholder="Courses (comma separated)"
        value={form.courses}
        onChange={(e) => setForm({ ...form, courses: e.target.value })}
      />

      <button type="submit">Add Student</button>

      {success && <p className="success">Student added!</p>}
    </form>
  );
}

export default AddStudentForm;
