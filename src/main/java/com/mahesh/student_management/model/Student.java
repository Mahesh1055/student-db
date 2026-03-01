package com.mahesh.student_management.model;

import lombok.Data;

@Data
public class Student {
    private int id;
    private String name;
    private String email;
    private String course;
    private int age;
}