import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Cars } from '../models/interface';

@Injectable({
  providedIn: 'root'
})
export class ItemsapiService {

  public items = signal<Cars[]>([]);
  private _apiUrl = 'http://localhost:5050/cars';
  private _http = inject(HttpClient);

  getItems() {
    this._http.get<Cars[]>(this._apiUrl)
      .subscribe(data => {
        this.items.set(data);
      });
  }

  addItem(myMake: string, myModel: string, myYear: string, myImage: string) {
    let car = { make: myMake, model: myModel, year: myYear, image: myImage };
    this._http.post<Cars[]>(this._apiUrl, car)
      .subscribe(() => { this.getItems(); });
  }

  deleteItem(myId: string) {
    this._http.delete(this._apiUrl + '/' + myId)
      .subscribe(() => { this.getItems(); });
  }
}