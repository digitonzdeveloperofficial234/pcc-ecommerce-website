import { Component, OnInit, Input, SimpleChanges } from '@angular/core';
import { FilterBaseComponent } from '../filters-base.component';
import { SelectItem } from 'primeng/api';

@Component({
  selector: 'sort-filter',
  templateUrl: './sort-filter.component.html',
  styleUrls: ['./sort-filter.component.scss']
})
export class SortFilterComponent extends FilterBaseComponent implements OnInit {
  @Input() items: SelectItem[];
  value: any;
  selectedFilter: any = null;
  constructor() { 
    super();
  }

  ngOnInit() {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.items) {
      this.items = changes.items.currentValue;
    }
  }

  sortByPrice($event) {
    console.log($event);
  }
}
