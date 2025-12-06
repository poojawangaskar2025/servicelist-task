import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodolistComponent } from './shared/components/todolist/todolist.component';
import { ProductlistComponent } from './productlist/productlist.component';
import { GroceryComponent } from './shared/components/grocery/grocery.component';
import { MilkproductComponent } from './shared/components/milkproduct/milkproduct.component';
import { StatlistComponent } from './shared/components/statlist/statlist.component';

@NgModule({
  declarations: [
    AppComponent,
    TodolistComponent,
   ProductlistComponent,
   GroceryComponent,
   MilkproductComponent,
   StatlistComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
