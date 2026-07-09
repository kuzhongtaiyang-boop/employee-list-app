import "./App.css";
import { Header } from "./pages/Header";
import EmployeeList from "./pages/EmployeeList";

export default function MyApp() {
  const fetchEmployees = async () => {}
  return (
    <div className="App">
      <Header fetchEmployees={fetchEmployees}/>
      <EmployeeList />
    </div>
  );
}
