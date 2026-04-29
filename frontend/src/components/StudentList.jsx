function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="list-section">
        <h2>Students</h2>
        <p className="empty-msg">No students found.</p>
      </div>
    );
  }

  return (
    <div className="list-section">
      <h2>Students ({students.length})</h2>
      <div className="student-cards">
        {students.map((student) => (
          <div className="student-card" key={student.id}>
            <div className="card-info">
              <p className="card-name">{student.name}</p>
              <p className="card-detail">{student.email}</p>
              <p className="card-detail">{student.course}</p>
            </div>
            <div className="card-actions">
              <button className="btn-edit" onClick={() => onEdit(student)}>Edit</button>
              <button className="btn-delete" onClick={() => onDelete(student.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentList;
