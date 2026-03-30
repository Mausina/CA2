import { Component } from '@angular/core';
import { AdditemComponent } from '../additem/additem.component';
import { ListitemsComponent } from '../listitems/listitems.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AdditemComponent, ListitemsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {}