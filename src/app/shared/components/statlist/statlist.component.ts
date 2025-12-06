import { Component, OnInit } from '@angular/core';
import { Istate } from '../../model/statelist.interface';
import { StatelistService } from '../../services/statelist.service';

@Component({
  selector: 'app-statlist',
  templateUrl: './statlist.component.html',
  styleUrls: ['./statlist.component.scss']
})
export class StatlistComponent implements OnInit {

statelistArr:Istate[]=[]
  constructor(
    private _statelistservice:StatelistService
  ) { }

  ngOnInit(): void {
   this._statelistservice.fetchAllstate()
    .subscribe((res: Istate[])=>{
      this.statelistArr =res;
      console.log(this.statelistArr)
    })
  }

}
