package SamarthBhaiyaMidTerm.SamarthBhaiyaTest.controller;

import SamarthBhaiyaMidTerm.SamarthBhaiyaTest.model.Student;
import SamarthBhaiyaMidTerm.SamarthBhaiyaTest.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// Yeh controller hai — REST APIs yahin define hoti hain
// CrossOrigin lagaya hai taaki React frontend (port 3000) se API call ho sake
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService studentService;

    // Spring automatically StudentService ka bean dega
    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // POST /students — naya student banao aur database mein daalo
    @PostMapping
    public ResponseEntity<String> createStudent(@RequestBody Student student) {
        studentService.addStudent(student);
        return new ResponseEntity<>("Student add ho gaya database mein!", HttpStatus.CREATED);
    }

    // GET /students — saare students ki list bhejo
    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        List<Student> list = studentService.fetchAllStudents();
        return new ResponseEntity<>(list, HttpStatus.OK);
    }

    // GET /students/{id} — ek particular student ko ID se dhundho
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable int id) {
        Student student = studentService.fetchStudentById(id);
        return new ResponseEntity<>(student, HttpStatus.OK);
    }

    // PUT /students/{id} — student ki details update karo
    @PutMapping("/{id}")
    public ResponseEntity<String> updateStudent(@PathVariable int id, @RequestBody Student student) {
        studentService.modifyStudent(id, student);
        return new ResponseEntity<>("Student ki info update ho gayi!", HttpStatus.OK);
    }

    // DELETE /students/{id} — student ko database se hatao
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable int id) {
        studentService.removeStudent(id);
        return new ResponseEntity<>("Student delete ho gaya!", HttpStatus.OK);
    }
}
