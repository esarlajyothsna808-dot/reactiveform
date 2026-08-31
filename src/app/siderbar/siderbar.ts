import { Component } from '@angular/core';
import { RouterLink,RouterLinkActive } from '@angular/router';
@Component({
  imports: [RouterLink,RouterLinkActive],
  selector: 'app-siderbar',
  standalone:true,
  templateUrl: './siderbar.html',
  styleUrl: './siderbar.css'
})
export class SiderbarComponent {}
