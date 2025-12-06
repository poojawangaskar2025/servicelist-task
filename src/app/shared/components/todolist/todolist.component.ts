import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Itodo } from '../../model/todo';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})
export class TodolistComponent implements OnInit {
todosArr:Itodo[]=[]
  constructor(
    private _todoService:TodoService
  ) { }

  ngOnInit(): void {
   this._todoService.fetchAllTodos()
    .subscribe(res=>{
      this.todosArr =res;
      console.log(this.todosArr)
    })
  }

}
