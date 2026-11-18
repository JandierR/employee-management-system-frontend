import { useState, useEffect } from 'react';
import axios from 'axios';
import EmployeeManagement from './Components/EmployeeManagement';
import Sidebar from './Components/Sidebar';
import NoSelected from './Components/NoSelected';
import DepartmentManagement from './Components/DepartmentManagement';
import EmployeeModal from './Components/EmployeeModal';
import DepartmentModal from './Components/DepartmentModal';
import type { Department, Employee } from './Types';
import apiClient from './api/axiosClient';

interface DashboardState {
  dashboardId: number;
  dashboards: { dashboardId: number; dashboardName: string }[];
  employees: Employee[];
  departments: Department[];
}
interface BackendDataState {
  employees: Employee[];
  departments: Department[];
}

function App() {
  const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);
  const [isDepartmentModalOpen, setisDepartmentModalOpen] = useState(false);
  const [selectedDashboard, setSelectedDashboard] = useState<DashboardState>({
    dashboardId: 0,
    dashboards: [
      { dashboardId: 1, dashboardName: 'Employees' },
      { dashboardId: 2, dashboardName: 'Departments' },
    ],
    employees: [],
    departments: [],
  });

  useEffect(() => {
    Promise.all([
      apiClient.get<Employee[]>('/employees'),
      apiClient.get<Department[]>('/departments'),
    ])
      .then(([employeesResponse, departmentsResponse]) => {
        setSelectedDashboard((prevState) => {
          return {
            ...prevState,
            employees: employeesResponse.data,

            departments: departmentsResponse.data,
          };
        });
      })
      .catch((err) => {
        console.error('Connection failed:', err);
        setError('Could not connect to Spring Boot.');
      });
  }, []);

  const [error, setError] = useState('');
  const [editModeId, setEditModeId] = useState<number | null>(null);

  function handleUpdateDepartment(department: Department) {
    apiClient
      .put<Department>(`/departments/${department.id}`, department)
      .then(({ data: updatedDepartment }) => {
        setSelectedDashboard((prevState) => ({
          ...prevState,
          departments: prevState.departments.map((emp) =>
            emp.id === updatedDepartment.id ? updatedDepartment : emp,
          ),
        }));
        setEditModeId(null);
      })
      .catch((error) => {
        console.error('Error updating department:', error);
      });
  }

  function handleUpdateEmployee(employee: Employee) {
    apiClient
      .put<Employee>(`/employees/${employee.id}`, employee)
      .then(({ data: updatedEmployee }) => {
        setSelectedDashboard((prevState) => ({
          ...prevState,
          employees: prevState.employees.map((emp) =>
            emp.id === updatedEmployee.id ? updatedEmployee : emp,
          ),
        }));
        setEditModeId(null);
      })
      .catch((error) => {
        console.error('Error updating employee:', error);
      });
  }

  function handleSaveDepartment(department: Department) {
    apiClient
      .post<Department>('/departments', department)
      .then((response) => {
        const savedDepartment = response.data;

        setSelectedDashboard((prevState) => {
          return {
            ...prevState,
            departments: [...prevState.departments, savedDepartment],
          };
        });
        setisDepartmentModalOpen(false);
      })
      .catch((error) => {
        console.error('Error creating department:', error);
      });
  }

  function handleSaveEmployee(employee: Employee) {
    apiClient
      .post<Employee>('/employees', employee)
      .then((response) => {
        const savedEmployee = response.data;

        setSelectedDashboard((prevState) => {
          return {
            ...prevState,
            employees: [...prevState.employees, savedEmployee],
          };
        });
        setIsEmployeeModalOpen(false);
      })
      .catch((error) => {
        console.error('Error creating Employee:', error);
      });
  }

  function showSelectedDashboard(selectedDashboardId: number) {
    setSelectedDashboard((prevState) => ({
      ...prevState,
      dashboardId: selectedDashboardId,
    }));

    setEditModeId(0);
  }

  function handleDeleteDepartment(id: number) {
    apiClient
      .delete(`/departments/${id}`)
      .then(() => {
        setSelectedDashboard((prev) => ({
          ...prev,
          departments: prev.departments.filter((d) => d.id !== id),
        }));
      })
      .catch((err) => {
        if (err.response && err.response.status === 409) {
          alert(err.response.data);
        } else {
          console.error('Delete failed:', err);
          alert('An unexpected error occurred while deleting.');
        }
      });
  }

  function handleDeleteEmployee(id: number) {
    apiClient
      .delete(`/employees/${id}`)
      .then(() => {
        setSelectedDashboard((prev) => ({
          ...prev,
          employees: prev.employees.filter((e) => e.id !== id),
        }));
      })
      .catch((err) => {
        console.error('Delete failed:', err);
        alert('An unexpected error occurred while deleting.');
      });
  }

  function startEditing(currentId: number) {
    setEditModeId(currentId);
  }

  function goBackNoSelectedView() {
    setSelectedDashboard((prevState) => ({
      ...prevState,
      dashboardId: 0,
    }));
  }

  function addNewEmployee() {
    setIsEmployeeModalOpen(true);
  }
  function addNewDepartment() {
    setisDepartmentModalOpen(true);
  }

  let content = <NoSelected />;

  if (selectedDashboard.dashboardId === 1)
    content = (
      <EmployeeManagement
        onAddEmployee={addNewEmployee}
        employeeList={selectedDashboard.employees}
        onDelete={handleDeleteEmployee}
        updateEmployee={handleUpdateEmployee}
        editModeId={editModeId}
        startEditing={startEditing}
      />
    );
  else if (selectedDashboard.dashboardId === 2)
    content = (
      <DepartmentManagement
        onAddDepartment={addNewDepartment}
        departmentList={selectedDashboard.departments}
        onDelete={handleDeleteDepartment}
        editModeId={editModeId}
        updateDepartment={handleUpdateDepartment}
        startEditing={startEditing}
      />
    );

  return (
    <main className="flex min-h-screen  bg-gray-50">
      <Sidebar
        goBack={goBackNoSelectedView}
        showDashboard={showSelectedDashboard}
        dashboards={selectedDashboard.dashboards}
      />
      <main className="min-w-0 flex-1">
        {content}
        {isEmployeeModalOpen ? (
          <EmployeeModal
            isOpen={isEmployeeModalOpen}
            departmentList={selectedDashboard.departments}
            onClose={() => {
              (setIsEmployeeModalOpen(false), setError(''));
            }}
            onAdd={handleSaveEmployee}
            error={error}
            setError={setError}
            existingEmployees={selectedDashboard.employees}
          />
        ) : null}

        {isDepartmentModalOpen ? (
          <DepartmentModal
            isOpen={isDepartmentModalOpen}
            onClose={() => {
              (setisDepartmentModalOpen(false), setError(''));
            }}
            onAdd={handleSaveDepartment}
            setError={setError}
            myError={error}
            existingDepartments={selectedDashboard.departments}
          />
        ) : null}
        {/* EmployeeManagment will be shown when Employees button in the Sidebar Main Meny is selected */}
        {/* <EmployeeManagement /> */}
        {/* <ConnectionTest /> */}
      </main>
    </main>
  );
}

export default App;
