function StudentCard({ student, onView, onEdit }) {
  const image = student.image  || student.img;

  return (
    <article className="student-card">
      {image && <img src={image} alt={student.name} />}
      <h3>{student.name}</h3>
      <p>Course: {student.course}</p>
      <p>City: {student.city}</p>
      <p>Email: {student.email}</p>
      <button onClick={() => onView(student.id)}>View Details</button>
      <button onClick={()=> onEdit(student.id)}>Edit</button>
      
    </article>
  );
}

export default StudentCard;








