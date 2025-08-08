import { Component, OnInit, Input, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { BasePageComponent } from '../../base.page.component';
import { Filters } from 'src/app/pages/shop/shop.component';

@Component({
  selector: 'item-class-list-search',
  templateUrl: './item-class-list-search.component.html',
  styleUrls: ['./item-class-list-search.component.scss']
})
export class ItemClassListSearchComponent extends BasePageComponent implements OnInit {
  @Input() itemClassesOnSearch: any[];
  @Input() maxHeight?: string = '250px';

  @Output() onItemClassItemClicked = new EventEmitter();

  
  limitedCategories: any[];
  toggleExpandIcon: boolean = true;

  filter: Filters = {
    label: null, value: null, filterType: null, description: null
  };

  constructor() {
    super();
   }

  ngOnInit() { }

  // tslint:disable-next-line:use-lifecycle-interface
  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.itemClassesOnSearch) {
      this.itemClassesOnSearch = changes.itemClassesOnSearch.currentValue;
      // this.addIconStatus();
      // this.setToLimitItems();
    }
  }


  itemClassNameClicked() {
    // this.filter.label = this.itemClassName;
    // this.filter.value = this.itemClassLevel2Id;
    // this.filter.filterType = `ItemClass`;
    // this.filter.description = `Category: ${this.itemClassName}`;
    // this.onItemClassItemClicked.emit(this.getItemClassFilter());
  }

  itemClassSelected(itemClassesOnSearch) {
    this.setItemClassFilter(itemClassesOnSearch);
    this.onItemClassItemClicked.emit(this.getItemClassFilter());
  }

  setItemClassFilter(itemClass) {
    this.filter.label = itemClass.ItemClassName;
    this.filter.value = itemClass.ItemItemClassId;
    this.filter.filterType = `ItemClass`;
    this.filter.description = `Showing result for ${itemClass.ItemClassName}`;
  }

  getItemClassFilter() {
    return this.filter;
  }

  expandLevel4List(itemClass) {
    // this.onItemClassLevel3Expand.emit(itemClass);
  }
  
}
