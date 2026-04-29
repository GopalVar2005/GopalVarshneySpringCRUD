// Backend base URL — Spring Boot runs on port 8080
const BASE_URL = "http://localhost:8080/students";

// Fetch all students
export async function getAllStudents() {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Failed to fetch students");
  return response.json();
}

// Fetch a single student by ID
export async function getStudentById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) throw new Error("Failed to fetch student");
  return response.json();
}

// Create a new student
export async function createStudent(student) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) throw new Error("Failed to create student");
  return response.text();
}

// Update an existing student
export async function updateStudent(id, student) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) throw new Error("Failed to update student");
  return response.text();
}

// Delete a student
export async function deleteStudent(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete student");
  return response.text();
}
