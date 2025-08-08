import { Component, OnInit, Input, Output, ViewEncapsulation } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { FilterBaseComponent } from '../filters-base.component';
import { Filters } from 'src/app/pages/shop/shop.component';
@Component({
  selector: 'filter-slider',
  templateUrl: './filter-slider.component.html',
  styleUrls: ['./filter-slider.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class FilterSliderComponent extends FilterBaseComponent
  implements OnInit {
  @Input() fromValue: number;
  @Input() toValue: number;
  // tslint:disable-next-line:no-output-on-prefix
  @Output() onChangeRange = new EventEmitter();
  rangeValues: number[] = [];

  filter: Filters = {
    label: null, value: null, filterType: null, description: null
  };

  
  constructor() {
    super();
  }

  val = 50;
  ngOnInit() {
    this.fromValue
      ? this.rangeValues.push(this.fromValue)
      : this.rangeValues.push(0),
      this.toValue
        ? this.rangeValues.push(this.toValue)
        : this.rangeValues.push(500);
  }
  priceChange(e) {
    if (e && e.values) {
      this.rangeValues = e.values;
      this.setRangeFilter();
      this.onChangeRange.emit(this.getRangeFilter());
    }
  }

  setRangeFilter() {
    this.filter.label = "Price Range";
    this.filter.value = {$between: this.rangeValues};
    this.filter.filterType = `Price`;
    this.filter.description = `Price: from ${this.rangeValues[0]} to ${this.rangeValues[1]}`;
  }

  getRangeFilter() {
    return this.filter;
  }
}
