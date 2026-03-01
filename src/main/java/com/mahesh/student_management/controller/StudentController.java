package com.mahesh.student_management.controller;

import com.mahesh.student_management.model.Student;
import com.mahesh.student_management.repository.StudentRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
// @CrossOrigin("*")
public class StudentController {

    private final StudentRepository repository;

    public StudentController(StudentRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public String addStudent(@RequestBody Student student) {
        repository.save(student);
        return "Student Added Successfully!";
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable int id) {
        repository.delete(id);
        return "Deleted Successfully!";
    }

    @PutMapping("/{id}")
public String updateStudent(@PathVariable int id, @RequestBody Student student) {
    repository.update(id, student);
    return "Updated Successfully!";
}
}
