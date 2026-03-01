import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent, updateStudent } from "../services/studentService";

function StudentPage() {

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    age: ""
  });

  const fetchStudents = () => {
    getStudents().then(res => setStudents(res.data));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      updateStudent(editId, formData).then(() => {
        fetchStudents();
        setEditId(null);
      });
    } else {
      addStudent(formData).then(() => fetchStudents());
    }

    setFormData({ name: "", email: "", course: "", age: "" });
  };

  const handleEdit = (student) => {
    setEditId(student.id);
    setFormData(student);
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">Student Management System</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="card p-3 mb-4 shadow">
        <div className="row">
          <div className="col">
            <input className="form-control" name="name" placeholder="Name"
              value={formData.name} onChange={handleChange} required />
          </div>

          <div className="col">
            <input className="form-control" name="email" placeholder="Email"
              value={formData.email} onChange={handleChange} required />
          </div>

          <div className="col">
            <input className="form-control" name="course" placeholder="Course"
              value={formData.course} onChange={handleChange} required />
          </div>

          <div className="col">
            <input className="form-control" name="age" placeholder="Age"
              value={formData.age} onChange={handleChange} required />
          </div>

          <div className="col">
            <button className="btn btn-primary w-100">
              {editId ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </form>

      {/* Search */}
      <input
        className="form-control mb-3"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <table className="table table-bordered table-striped shadow">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{student.age}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(student)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    deleteStudent(student.id).then(() => fetchStudents());
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default StudentPage;