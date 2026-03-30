import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemsapiService } from '../../services/itemsapi.service';

@Component({
  selector: 'app-additem',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './additem.component.html',
  styleUrl: './additem.component.css'
})
export class AdditemComponent {
  private service = inject(ItemsapiService);
  make = '';
  model = '';
  year = '';
  image = '';

  addItem() {
    if (this.make && this.model && this.year) {
      this.service.addItem(this.make, this.model, this.year, this.image);
      this.make = '';
      this.model = '';
      this.year = '';
      this.image = '';
    }
  }
}