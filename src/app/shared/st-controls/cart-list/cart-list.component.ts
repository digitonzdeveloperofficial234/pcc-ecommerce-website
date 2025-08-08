import { Component, OnInit, Input, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { BasePageComponent } from '../../base.page.component';
import { Filters } from 'src/app/pages/shop/shop.component';

@Component({
  selector: 'cart-list',
  templateUrl: './cart-list.component.html',
  styleUrls: ['./cart-list.component.scss']
})

export class CartListComponent extends BasePageComponent implements OnInit {

  constructor() {
    super();
   }
  ngOnInit() { }
  
}
