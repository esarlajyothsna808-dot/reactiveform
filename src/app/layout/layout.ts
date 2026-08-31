import { Component } from '@angular/core';
import { SiderbarComponent } from '../siderbar/siderbar';
import { RouterOutlet } from '@angular/router';
@Component({
  imports: [SiderbarComponent,RouterOutlet],
  selector: 'app-layout',
  standalone:true,
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class LayoutComponent {}
