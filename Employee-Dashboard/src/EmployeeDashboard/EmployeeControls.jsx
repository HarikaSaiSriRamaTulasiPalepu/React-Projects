import { useContext } from "react";
import EmployeeContext from "./EmployeeContext";

function EmployeeControls() {
  const { employee, setEmployee } =
    useContext(EmployeeContext);

  const changeStatus = () => {
    setEmployee({
      ...employee,
      status:
        employee.status === "Active"
          ? "Inactive"
          : "Active",
    });
  };

  return (
    <div className="card">
      <h2>Controls</h2>

      <button onClick={changeStatus}>
        Change Status
      </button>
    </div>
  );
}

export default EmployeeControls;