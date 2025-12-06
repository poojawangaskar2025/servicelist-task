import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Imilkpro } from "../model/milkpro.interface";

@Injectable({
    providedIn:'root'
})
export class MilkprodService{
     milkprodArr :Array<Imilkpro>=[

        {
            milkItem:"Milk",
            milkId:'123'
        },
        {
            milkItem:"Curd",
            milkId:'123'
        },
        {
            milkItem:"Butter",
            milkId:'123'
        },
        {
            milkItem:"Paneer",
            milkId:'123'
        },
        {
            milkItem: "Cheese",
            milkId:'123'
        },

                {
            milkItem:"Ghee",
            milkId:'123'
        },
        {
            milkItem:"Rice",
            milkId:'123'
        },


    ]
    fetchAllmilkpro(): Observable<Imilkpro[]>{
     return of( this. milkprodArr)
    }
}