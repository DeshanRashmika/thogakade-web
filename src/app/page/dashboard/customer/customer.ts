import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule, NgFor, NgForOf, NgIf } from '@angular/common';
import Swal from 'sweetalert2';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerModel } from '../../../../model/type';

@Component({
  selector: 'app-customer',
  imports: [ FormsModule, CommonModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer implements OnInit {
  customerList: any = [];
  customerObj: CustomerModel = {
    id: '',
    title: '',
    name: '',
    dob: {},
    salary: 0,
    address: '',
    city: '',
    province: '',
    postalCode: 0
  };
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {

    this.getAll();
  }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  AddCustomer(): void {

    console.log(this.customerObj);
    this.http.post('http://localhost:8080/customers/add', this.customerObj).subscribe(data => {
      console.log(data);
      if (data === 1) {
        Swal.fire({
          title: `${this.customerObj.name} added successfully`,
          icon: "success",
          draggable: true
        });
      }
        this.getAll();
    }
    );
  }

  getAll(): void {
    this.http.get<Array<CustomerModel>>('http://localhost:8080/customers/all').subscribe((list) => {
      console.log(list);

      this.customerList = list;
      this.cdr.detectChanges();
    });
  }
}
