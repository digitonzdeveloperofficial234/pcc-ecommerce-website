import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges,
  Output,
  OnChanges
} from "@angular/core";
import { SystemUser, CartDetail, Item, ItemClass } from "src/app/shared/models";
import { Router } from "@angular/router";
import { CustomerService, CartService, ItemClassService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from 'src/app/shared/base.page.component';
import { NavbarService } from 'src/app/pages/nav-bar/nav-bar.service';
import { Filters } from 'src/app/pages/shop-pcg/shop.component';

@Component({
  selector: "category-menu",
  templateUrl: "./category-menu.component.html",
  styleUrls: ["./category-menu.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class CategoryMenuComponent extends BasePageComponent implements OnInit, OnChanges  {
  @Input() itemClassName?: string = "Categories";
  @Input() itemClassLevel2Id?: number;
  @Input() itemClasses: any[];
  @Input() maxHeight?: string = '250px';
  @Input() showMegaMenu? = false;

  @Output() onItemClassItemClicked = new EventEmitter();
  @Output() onItemClassLevel3Expand = new EventEmitter();

  
  limitedCategories: any[];
  toggleExpandIcon: boolean = true;


  filter: Filters = {
    label: null, value: null, filterType: null, description: null, itemClassLevel: null
  };

  constructor() {
    super();
   }

  ngOnInit() { 
    this.setToLimitItems();
   }

  // tslint:disable-next-line:use-lifecycle-interface
  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.itemClasses) {
      this.itemClasses = changes.itemClasses.currentValue;
      this.addIconStatus();
      this.setToLimitItems();
    }
  }

  setToLimitItems() {
    this.limitedCategories = [];
    if (this.itemClasses.length > 5) {
     this.limitedCategories = this.itemClasses.slice(0,5);
    } else {
      this.limitedCategories = this.itemClasses;
    }
  }

  setToAllItems() {
    this.limitedCategories = [];
    this.limitedCategories = this.itemClasses;
  }
  
  toggleViewButton() {
    // this.toggleViewMoreButton = !this.toggleViewMoreButton;
    /*if(!this.toggleViewMoreButton) {
      this.setToAllItems();
    } else {
      this.setToLimitItems();
    }*/
  }

  itemClassNameClicked() {
    this.filter.label = this.itemClassName;
    this.filter.value = this.itemClassLevel2Id;
    this.filter.filterType = `ItemClass`;
    this.filter.description = `Category: ${this.itemClassName}`;
    this.filter.itemClassLevel = 2;
    this.onItemClassItemClicked.emit(this.getItemClassFilter());
  }

  itemClassSelected(itemClass, level) {
    this.setItemClassFilter(itemClass,level);
    this.onItemClassItemClicked.emit(this.getItemClassFilter());
  }

  setItemClassFilter(itemClass, level) {
    this.removeOtherChecked(itemClass.value);
    this.filter.label = itemClass.label;
    this.filter.value = itemClass.value;
    this.filter.filterType = `ItemClass`;
    this.filter.itemClassLevel = level;
    this.filter.description = `${this.itemClassName}: ${itemClass.label}`;
  }

  getItemClassFilter() {
    return this.filter;
  }

  expandLevel4List(itemClass) {
    // this.onItemClassLevel3Expand.emit(itemClass);
  }

  addIconStatus() {
    this.itemClasses.map(itemClass => {
      itemClass["toggleExpandIcon"] = true;
      itemClass["itemCheckbox"] = false;
      return itemClass;
    });
  }

  removeOtherChecked (id: number){
    this.itemClasses.map(itemClass => {
      if (itemClass.value != id) {
        itemClass["itemCheckbox"] = false;
      }
      return itemClass;
    });
  }

}