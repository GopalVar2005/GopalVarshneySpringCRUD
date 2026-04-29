import { useState, useEffect } from "react";

function StudentForm({ onSubmit, editingStudent, onCancelEdit }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setEmail(editingStudent.email);
      setCourse(editingStudent.course);
    } else {
      setName("");
      setEmail("");
      setCourse("");
    }
  }, [editingStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email, course });
    setName("");
    setEmail("");
    setCourse("");
  };

  return (
    <div className="form-section">
      <h2>{editingStudent ? "Update Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Course</label>
        <input
          type="text"
          placeholder="Enter course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />
        <div className="form-buttons">
          <button type="submit">
            {editingStudent ? "Update" : "Add"}
          </button>
          {editingStudent && (
            <button type="button" className="btn-cancel" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
