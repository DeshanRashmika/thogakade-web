import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, NgForOf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemFieldContext } from '@angular/forms/signals';
import { ItemModel } from '../../../../model/type';

@Component({
  selector: 'app-item',
  imports: [CommonModule,NgForOf,FormsModule],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class Item {
      ItemList: ItemModel[] = [];
      itemObj: ItemModel = {
        itemCode: '',
        packSize: '',
        description: '',
        unitPrice: 0,
        qtyOnHand: 0
      };


    constructor(private http: HttpClient) {
      this.getAll();
    }

    getAll(): void {
        this.http.get<Array<ItemModel>>('http://localhost:8080/item/all').subscribe((list) => {
          console.log(list);
          
          this.ItemList = list;
        });
      }

}
