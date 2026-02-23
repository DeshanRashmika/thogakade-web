import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { OrderModel } from '../../../../model/type';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-order',
  imports: [CommonModule, FormsModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit {
  orderList: any = [];
  orderObj: OrderModel = {
    orderId: '',
    orderDate: {},
    customerId: ''
  };

    constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {

    this.getAll();
  }

  getAll(): void {
    this.http.get<Array<OrderModel>>('http://localhost:8080/order/all').subscribe((Orderlist: any) => {
      console.log(Orderlist);
      this.orderList = Orderlist;
      this.cdr.detectChanges();
    });
  }
AddOrder() {
  console.log(this.orderObj);
  this.http.post('http://localhost:8080/order/add', this.orderObj).subscribe(data => {
    if (data === 1) {
          Swal.fire({
                    title: `${this.orderObj.orderId} added successfully`,
                    icon: "success",
                    draggable: true
                  });
    console.log(data);
    this.getAll();
    }
  } );
}

  ngOnInit(): void {
throw new Error('Method not implemented.');
  }

}
