import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, NgForOf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemFieldContext } from '@angular/forms/signals';
import { ItemModel } from '../../../../model/type';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-item',
  imports: [CommonModule,FormsModule],
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class Item implements OnInit{

        ItemList: ItemModel[] = [];
      itemObj: ItemModel = {
        itemCode: '',
        packSize: '',
        description: '',
        unitPrice: 0,
        qtyOnHand: 0
      };

AddItem() {
  console.log(this.itemObj);
  this.http.post('http://localhost:8080/item/add', this.itemObj).subscribe(data => {
    console.log(data);
    if (data === 1) {
    Swal.fire({
              title: `${this.itemObj.itemCode} added successfully`,
              icon: "success",
              draggable: true
            });
      
    }
    this.getAll();
  });
} 
    constructor(private http: HttpClient,private cdr: ChangeDetectorRef) {
      this.getAll();
    }
  ngOnInit(): void {
    this.cdr.detectChanges();
  }

    getAll(): void {
        this.http.get<Array<ItemModel>>('http://localhost:8080/item/all').subscribe((list) => {
          console.log(list);
          
          this.ItemList = list;
          
    this.cdr.detectChanges();
        });
      }

}
