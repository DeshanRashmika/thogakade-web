export interface CustomerModel {
    id: string;
     title: string;
     name: string;
     dob: object;
     salary: number;
     address: string;
     city: string;
     province: string;
     postalCode: number;
}

export interface ItemModel {
    itemCode: string;
    packSize: string;
    description: string;
    unitPrice: number;
    qtyOnHand: number;
}

export interface OrderModel {
    orderId: string;
    orderDate: object;
    customerId: string;
}