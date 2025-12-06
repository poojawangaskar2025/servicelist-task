import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { Istate } from "../model/statelist.interface";

@Injectable({
    providedIn:'root'
})
export class StatelistService{
     statelistArr:Array<Istate>=[

        {
            statename:"Maharashtra",
            stateId:'123'
        },
        {
            statename:"Karnataka",
            stateId:'123'
        },
        {
            statename: "Gujarat",
            stateId:'123'
        },
        {
            statename:"Punjab",
            stateId:'123'
        },
        {
            statename:"Rajasthan",
            stateId:'123'
        },

    ]
    fetchAllstate(): Observable<Istate[]>{
     return of( this. statelistArr)
    }
}