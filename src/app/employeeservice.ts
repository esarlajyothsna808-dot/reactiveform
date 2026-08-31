import { Injectable } from '@angular/core';


@Injectable({
    providedIn:'root'
})
export class Employeeservice {
    employees=[
         {
      id: 1,
      name: 'John',
      department: 'IT',
      role: 'Developer',
      joinDate: '2026-01-10',
      
    },
    {
      id: 2,
      name: 'Priya',
      department: 'HR',
      role: 'Manager',
      joinDate: '2025-05-15' 
    }
  ];
  addEmployee(employee: any) {
    this.employees.push(employee);
  }

  getEmployees() {
    return this.employees;
  }

    
}
