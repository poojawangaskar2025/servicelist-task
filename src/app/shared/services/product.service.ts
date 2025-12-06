import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Iproduct } from "../model/product.interface";

@Injectable({
    providedIn:'root'
})
export class ProductService{
    productArr :Array<Iproduct>=[
        {
            productItem:"Mobile",
            productId:'1'
        },
        {
            productItem:"Laptop",
            productId:'1'
        },
        {
            productItem:"Headphones",
            productId:'1'
        }
    ]
    fetchAllproducts(): Observable<Iproduct[]>{
     return of( this.productArr)
    }
}