import Header from "./components/Header";
import StudentCard from "./components/StudentCard";
import Footer from "./components/Footer";
import students from "./data/students.js";
import { useState} from "react";
import "./App.css";

function App() {

  const [selectedStudent, setSelectedStudent] = useState(null);

  const [search, setSearch] = useState("");

  const[showform,setShowForm] = useState(false);

  const[studentlist,setStudentList] = useState(students);

  const[editStudent,setEditStudent]=useState(null);


  const[name,setName] = useState("");

  const[course,setCourse] = useState("");

  const[email,setEmail] = useState("");

  const[mobile,setMobile] = useState("");

  const[city,setCity] = useState("");

  const [img,setImg]=useState("");


  const filteredStudents = studentlist.filter((student) =>{
    return student.name.toLowerCase().includes(search.toLowerCase());
  });

  const handleView = ( id )=>{
    const student = studentlist.find((item) => item.id === id);
    setSelectedStudent(student ?? null);
  };

  const handleDelete = (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this student?");

  if (confirmDelete) {
    const updatedStudents = studentlist.filter(
      (student) => student.id !== id
    );

    setStudentList(updatedStudents);
    alert("Student deleted successfully");
  }
};

  const handleEdit = (id) => {
    const student = studentlist.find((item) => item.id === id);
    setEditStudent(student ?? null);
  }
  const handelUpdateStudent = () => {
    const updatedStudents = studentlist.map((student) => {
      if(student.id === editStudent.id)
        {
          return editStudent;
        }
        return student;
    });
    setStudentList(updatedStudents);
    setEditStudent(null);

    alert("Student updated successfully");
  };

  const handleClose = () => {
    setSelectedStudent(null);
  
  };


  const handelAddStudent = () => {
    const newStudent = {
      id: Date.now(),
      name:name,
      course:course,
      email:email,
      mobile:mobile,
      city:city,
      image: img? URL.createObjectURL(img) :"/default.png",
    };

    setStudentList([...studentlist, newStudent]);
    
    setName("");
    setCourse("");
    setEmail("");
    setMobile("");
    setCity("");
    setImg("");

    setShowForm(false);
  };

  return (
    <div>

      <Header />

      <main className ="container">
        <h1>Student Managment System</h1>


        <button onClick={() => setShowForm(true)}>Add NewStudent</button>

        

        {showform &&(
          <div className="student-form">
            <h2>Add New Student</h2>
            <input type="text" placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
             />

            <input type="text" placeholder="Enter Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
             />

            <input type="email" placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
             />

            <input type="number" placeholder="Enter mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
             />

            <input type="text" placeholder="Enter City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
             />

             <lable>Student Image</lable>

            <input
             type="file"
             accept="image/*"
              onChange={(e) => setImg(e.target.files[0])}
              />


            <div className="form-buttons">
              <button className="add-btn" onClick={handelAddStudent}>Add Student</button>
              <button className="cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
            </div>


          </div>
        )}

        {editStudent &&(
          <div className="student-form">
            <h2>Edit Student</h2>

            <input
              type="text"
              placeholder="Student Name"
              value={editStudent.name}
              onChange={(e) => setEditStudent({...editStudent, name: e.target.value})}
            />
            <input
              type="text"
              placeholder="Enter Course"
              value={editStudent.course}
              onChange={(e) => setEditStudent({...editStudent, course: e.target.value})}
            />
            <input
              type="email"
              placeholder="Enter Email"
              value={editStudent.email}
              onChange={(e) => setEditStudent({...editStudent, email: e.target.value})}
            />
            <input
              type="number"
              placeholder="Enter mobile number"
              value={editStudent.mobile || ""}
              onChange={(e) => setEditStudent({...editStudent, mobile: e.target.value})}
            />
            <input
              type="text"
              placeholder="Enter City"
              value={editStudent.city || ""}
              onChange={(e) => setEditStudent({...editStudent, city: e.target.value})}
            />
            <label>Student Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setEditStudent({...editStudent, image: URL.createObjectURL(file)});
                }
              }}
            />
            {editStudent.image && (
              <img src={editStudent.image} alt={editStudent.name} width="100" />
            )}
            <div className="form-buttons">
              <button className="add-btn" onClick={handelUpdateStudent}>Update Student</button>
              <button className="cancel-btn" onClick={() => setEditStudent(null)}>Cancel</button>
            </div>
          </div>
        )}

  <section id="students">
  <div className="search-box">

  <input
    type="text"
    placeholder="Search student"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <button className="search-btn">
    Search
  </button>
</div>

<div className ="student-grid">
  {filteredStudents.map((student) => (

              <StudentCard

              key={student.id}
              id={student.id}
              name={student.name}
              course={student.course}
              city={student.city}
              img={student.image}
              student={student}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
              />
            ))}

          </div>
          {filteredStudents.length === 0 &&(
            <h3>no student found</h3>
          )}
        </section>

        {selectedStudent && (
          <section className="profile-Details">
            <h2>Student Full Details</h2>
            <img
            src={selectedStudent.image || selectedStudent.img}
            alt={selectedStudent.name}
            />
            <h3>{selectedStudent.name}</h3>
            <p>Student ID: {selectedStudent.id}</p>
            <p>Course : {selectedStudent.course}</p>
            <p>Email : {selectedStudent.email}</p>
            <p>City: {selectedStudent.city}</p>
            <button onClick={handleClose}>Close Profile</button>

          </section>
        )}

      </main>

     
      

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;



        










