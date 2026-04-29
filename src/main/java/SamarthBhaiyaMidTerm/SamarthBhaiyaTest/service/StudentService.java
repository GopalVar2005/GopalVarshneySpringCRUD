package SamarthBhaiyaMidTerm.SamarthBhaiyaTest.service;

import SamarthBhaiyaMidTerm.SamarthBhaiyaTest.model.Student;
import SamarthBhaiyaMidTerm.SamarthBhaiyaTest.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

// Service layer — yeh controller aur repository ke beech mein kaam karta hai
@Service
public class StudentService {

    private final StudentRepository studentRepo;

    // Constructor se repository inject ho rahi hai
    public StudentService(StudentRepository studentRepo) {
        this.studentRepo = studentRepo;
    }

    // Naya student save karo
    public int addStudent(Student student) {
        return studentRepo.saveStudent(student);
    }

    // Poore students ki list laao
    public List<Student> fetchAllStudents() {
        return studentRepo.getAllStudents();
    }

    // Ek student laao uski ID se
    public Student fetchStudentById(int id) {
        return studentRepo.getStudentById(id);
    }

    // Student ki info update karo
    public int modifyStudent(int id, Student student) {
        return studentRepo.updateStudent(id, student);
    }

    // Student hatao database se
    public int removeStudent(int id) {
        return studentRepo.deleteStudent(id);
    }
}
