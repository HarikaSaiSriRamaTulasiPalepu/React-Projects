import { useContext } from "react";
import EmployeeContext from "./EmployeeContext";

function EmployeeDetails() {
  const { employee, setEmployee } =
    useContext(EmployeeContext);

  return (
    <div className="card">
      <h2>Employee Details</h2>

      <input
        type="text"
        placeholder="Employee Name"
        value={employee.name}
        onChange={(e) =>
          setEmployee({
            ...employee,
            name: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Employee ID"
        value={employee.id}
        onChange={(e) =>
          setEmployee({
            ...employee,
            id: e.target.value,
          })
        }
      />
    </div>
  );
}

export default EmployeeDetails;