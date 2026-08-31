import { Component } from '@angular/core';
import { ReactiveFormsModule,FormGroup,FormControl } from '@angular/forms';
import { Router } from '@angular/router';;
import { Employeeservice } from '../employeeservice';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-addemployee',
  standalone:true,
  templateUrl: './addemployee.html'
})
export class AddemployeeComponent {
  employeeForm = new FormGroup({
    name: new FormControl(''),
    department: new FormControl(''),
    role: new FormControl(''),
    joinDate: new FormControl(''),
  });
    constructor(
    private employeeService: Employeeservice,
    private router: Router
  ) {}
  addemployee() {
    const employee={
      id: this.employeeService.employees.length + 1,
      name: this.employeeForm.value.name || '',
      department: this.employeeForm.value.department || '',
      role: this.employeeForm.value.role || '',
      joinDate: this.employeeForm.value.joinDate || '',
    };
    this.employeeService.addEmployee(employee);

    alert('Employee added successfully');
    this.employeeForm.reset({
      name: '',
      department: '',
      role: '',
      joinDate: '',
      
    });

    this.router.navigate(['/employees']);


  } 
}
