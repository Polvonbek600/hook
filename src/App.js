import logo from './logo.svg';
import './App.css';

function StudentList() {
  const students = ["Qudrat", "Aziza", "Bekzod"];

  return (
    <ul>
      {students.map((ism, index) => (
        <li key={index}>{ism}</li>
      ))}
    </ul>

  );
  
}


export default StudentList;
