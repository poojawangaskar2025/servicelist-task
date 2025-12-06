import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../shared/model/product.interface';
import { ProductService } from '../shared/services/product.service';

@Component({
  selector: 'app-productlist',
  templateUrl: './productlist.component.html',
  styleUrls: ['./productlist.component.scss']
})
export class ProductlistComponent implements OnInit {

productArr:Iproduct[]=[]
  constructor(
    private _productService:ProductService
  ) { }

  ngOnInit(): void {
   this._productService.fetchAllproducts()
    .subscribe((res: Iproduct[])=>{
      this.productArr =res;
      console.log(this.productArr)
    })
  }

}
