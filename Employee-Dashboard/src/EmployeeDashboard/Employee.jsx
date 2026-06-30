import { useState } from "react";
import EmployeeContext from "./EmployeeContext";
import EmployeeDetails from "./EmployeeDetails";
import EmployeeStatus from "./EmployeeStatus";
import EmployeeControls from "./EmployeeControls";
import "./Employee.css";

function Employee() {
  const [employee, setEmployee] = useState({
    name: "",
    id: "",
    status: "Active",
  });

  return (
    <EmployeeContext.Provider
      value={{ employee, setEmployee }}
    >
      <div className="container">
        <h1>Employee Dashboard</h1>

        <EmployeeDetails />
        <EmployeeStatus />
        <EmployeeControls />
      </div>
    </EmployeeContext.Provider>
  );
}

export default Employee;