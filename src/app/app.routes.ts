import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout';
import { EmployeelistComponent } from './employeelist/employeelist';
import { AddemployeeComponent } from './addemployee/addemployee';
export const routes: Routes = [
    {
        path:'',
        component:LayoutComponent,
        children :[
            {
                path:'',
                redirectTo:'employee-list',
                pathMatch:'full'
            },
            {
                path:'employee-list',
                component:EmployeelistComponent
            },
            {
                path:'add-employee',
                component:AddemployeeComponent
            }
        ]
    }
];
