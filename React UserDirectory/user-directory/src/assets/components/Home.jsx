import { Link } from "react-router-dom";
import {students} from "../data";
import "../style/Home.css"
function Home() {
  return (
    <div 
>
      <h1>Student List</h1>

      {students.map((student) => (
        <div key={student.id} className="container" >
          <h3>{student.name}</h3>

          <Link to={`/topic/${student.id}`}>
            🤵🏻
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Home;