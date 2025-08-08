import { Component, OnInit, Input, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { BasePageComponent } from '../../base.page.component';
import { Filters } from 'src/app/pages/shop/shop.component';

@Component({
  selector: 'item-class-list-dropdown',
  templateUrl: './item-class-list-dropdown.component.html',
  styleUrls: ['./item-class-list-dropdown.component.scss']
})
export class ItemClassListDropdownComponent extends BasePageComponent implements OnInit {
  @Input() itemClassName?: string = "Categories";
  @Input() itemClassLevel2Id?: number;
  @Input() itemClasses: any[];
  @Input() maxHeight?: string = '250px';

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
      return itemClass;
    });
  }
  
}
