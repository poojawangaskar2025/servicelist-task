import { Component, OnInit } from '@angular/core';
import { Imilkpro } from '../../model/milkpro.interface';
import { MilkprodService } from '../../services/milkproduct.service';

@Component({
  selector: 'app-milkproduct',
  templateUrl: './milkproduct.component.html',
  styleUrls: ['./milkproduct.component.scss']
})
export class MilkproductComponent implements OnInit {

milkprodArr:Imilkpro[]=[]
  constructor(
    private _milkprodService:MilkprodService
  ) { }

  ngOnInit(): void {
   this._milkprodService.fetchAllmilkpro()
    .subscribe((res: Imilkpro[])=>{
      this.milkprodArr =res;
      console.log(this.milkprodArr)
    })
  }

}
