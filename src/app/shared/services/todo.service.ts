import { Injectable } from "@angular/core";
import { Itodo } from "../model/todo";
import { Observable, of } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class TodoService{
    todosArr :Array<Itodo>=[
        {
            todoItem:"Js",
            todoId:'123'
        },
        {
            todoItem:"Css",
            todoId:'123'
        },
        {
            todoItem:"Html",
            todoId:'123'
        }

    ]
    fetchAllTodos(): Observable<Itodo[]>{
     return of( this.todosArr)
    }
}