import { useParams, Link } from "react-router-dom";
import {students} from "../data";

function Content() {
  const { id } = useParams();

  const student = students.find(
    (stu) => stu.id === Number(id)
  );

  if (!student) {
    return (
      <div>
        <h2>Student Not Found</h2>

        <Link to="/">
          Back Home
        </Link>
      </div>
    );
  }

  return (
    <div className="con2">
      <h1>Student Profile</h1>

      <h2>{student.name}</h2>

      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>
      <p>Gender: {student.gender}</p>
      <p>Email: {student.email}</p>
      <p>College: {student.college}</p>
      <p>About: {student.about}</p>

      <Link to="/">
        Back
      </Link>
    </div>
  );
}

export default Content;