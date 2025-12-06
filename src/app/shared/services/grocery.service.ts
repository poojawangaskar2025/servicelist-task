import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Igrocery } from "../model/grocery.interface";

@Injectable({
    providedIn:'root'
})
export class GroceryService{
    groceryArr :Array<Igrocery>=[

        {
            groceryItem:"Rice",
            groceryId:'123'
        },
        {
            groceryItem:"Oil",
            groceryId:'123'
        },
        {
            groceryItem:"Sugar",
            groceryId:'123'
        },
                {
            groceryItem:"Flour",
           groceryId:'123'
        },
                        {
            groceryItem:"Tea",
            groceryId:'123'
        },


    ]
    fetchAllgrocery(): Observable<Igrocery[]>{
     return of( this. groceryArr)
    }
}