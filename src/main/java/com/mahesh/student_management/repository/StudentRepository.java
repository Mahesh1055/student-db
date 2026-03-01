package com.mahesh.student_management.repository;

import com.mahesh.student_management.model.Student;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class StudentRepository {
   public int update(int id, Student student) {
    String sql = "UPDATE students SET name=?, email=?, course=?, age=? WHERE id=?";
    return jdbcTemplate.update(sql,
            student.getName(),
            student.getEmail(),
            student.getCourse(),
            student.getAge(),
            id);
}

    private final JdbcTemplate jdbcTemplate;

    public StudentRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public int save(Student student) {
        String sql = "INSERT INTO students(name, email, course, age) VALUES (?, ?, ?, ?)";
        return jdbcTemplate.update(sql,
                student.getName(),
                student.getEmail(),
                student.getCourse(),
                student.getAge());
    }

    public List<Student> findAll() {
        return jdbcTemplate.query("SELECT * FROM students",
                (rs, rowNum) -> {
                    Student s = new Student();
                    s.setId(rs.getInt("id"));
                    s.setName(rs.getString("name"));
                    s.setEmail(rs.getString("email"));
                    s.setCourse(rs.getString("course"));
                    s.setAge(rs.getInt("age"));
                    return s;
                });
    }

    public int delete(int id) {
        return jdbcTemplate.update("DELETE FROM students WHERE id=?", id);
    }
}