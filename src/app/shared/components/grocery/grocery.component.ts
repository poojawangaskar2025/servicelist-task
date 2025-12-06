import { Component, OnInit } from '@angular/core';
import { Igrocery } from '../../model/grocery.interface';
import { GroceryService } from '../../services/grocery.service';

@Component({
  selector: 'app-grocery',
  templateUrl: './grocery.component.html',
  styleUrls: ['./grocery.component.scss']
})
export class GroceryComponent implements OnInit {

groceryArr:Igrocery[]=[]
  constructor(
    private _groceryservice:GroceryService
  ) { }

  ngOnInit(): void {
   this._groceryservice.fetchAllgrocery()
    .subscribe(res=>{
      this.groceryArr =res;
      console.log(this.groceryArr)
    })
  }

}
