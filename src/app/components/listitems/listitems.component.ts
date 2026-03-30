import { Component, inject } from '@angular/core';
import { ItemsapiService } from '../../services/itemsapi.service';

@Component({
  selector: 'app-listitems',
  standalone: true,
  imports: [],
  templateUrl: './listitems.component.html',
  styleUrl: './listitems.component.css'
})
export class ListitemsComponent {
  service = inject(ItemsapiService);

  constructor() {
    this.service.getItems();
  }

  deleteItem(id: string) {
    this.service.deleteItem(id);
  }
}