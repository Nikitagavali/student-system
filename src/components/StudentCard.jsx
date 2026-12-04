function StudentCard({ student, onView, onEdit, onDelete }) {
  const image = student.image  || student.img;

  return (
    <article className="student-card">
      {image && <img src={image} alt={student.name} />}
      <h3>{student.name}</h3>
      <p>Course: {student.course}</p>
      <p>City: {student.city}</p>
      <p>Email: {student.email}</p>
      <button className="action-btn view-btn" onClick={() => onView(student.id)}>View Details</button>
      <button className="action-btn edit-btn" onClick={() => onEdit(student.id)}>Edit</button>
      <button className="action-btn delete-btn" onClick={() => onDelete(student.id)}>Delete</button>
      
    </article>
  );
}

export default StudentCard;








