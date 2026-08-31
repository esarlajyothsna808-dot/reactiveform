import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Employeeservice } from '../employeeservice';
@Component({
  imports: [RouterLink],
  
  selector: 'app-employeelist',
  standalone:true,
  templateUrl: './employeelist.html',
  styleUrl: './employeelist.css'
})
export class EmployeelistComponent {
  employees$: any;


  constructor(private employeeService:Employeeservice) {
   this. employees$ = this.employeeService.employees;
  }

}
