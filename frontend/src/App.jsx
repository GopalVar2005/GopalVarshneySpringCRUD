import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import { getAllStudents, createStudent, updateStudent, deleteStudent } from "./services/api";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  const showMessage = (msg) => {
    setMessage(msg);
    setError("");
    setTimeout(() => setMessage(""), 3000);
  };

  const showError = (err) => {
    setError(err);
    setMessage("");
    setTimeout(() => setError(""), 5000);
  };

  const loadStudents = async () => {
    try {
      const data = await getAllStudents();
      setStudents(data);
    } catch (err) {
      showError("Could not fetch students. Make sure the backend is running on port 8080!");
      setStudents([]);
    }
  };

  const handleFormSubmit = async (studentData) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, studentData);
        showMessage("Student updated successfully!");
        setEditingStudent(null);
      } else {
        await createStudent(studentData);
        showMessage("Student added successfully!");
      }
      loadStudents();
    } catch (err) {
      showError("Operation failed. Please check the backend connection.");
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      await deleteStudent(id);
      showMessage("Student deleted successfully!");
      loadStudents();
    } catch (err) {
      showError("Failed to delete student.");
    }
  };

  return (
    <div className="wrapper">
      <h1>Student Management System</h1>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="main-layout">
        <div className="left-panel">
          <StudentForm
            onSubmit={handleFormSubmit}
            editingStudent={editingStudent}
            onCancelEdit={handleCancelEdit}
          />
        </div>
        <div className="right-panel">
          <StudentList
            students={students}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
