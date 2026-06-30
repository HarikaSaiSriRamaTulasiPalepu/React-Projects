import { useContext } from "react";
import EmployeeContext from "./EmployeeContext";

function EmployeeStatus() {
  const { employee } =
    useContext(EmployeeContext);

  return (
    <div className="card">
      <h2>Employee Status</h2>

      <p>Name: {employee.name}</p>

      <p>ID: {employee.id}</p>

      <p>Status: {employee.status}</p>
    </div>
  );
}

export default EmployeeStatus;