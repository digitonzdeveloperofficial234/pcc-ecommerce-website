import { Component, OnInit, Input } from '@angular/core';
import { FilterBaseComponent } from '../filters-base.component';

@Component({
  selector: 'filter-checkbox',
  templateUrl: './filter-checkbox.component.html',
  styleUrls: ['./filter-checkbox.component.scss']
})
export class FilterCheckboxComponent  extends FilterBaseComponent  implements OnInit {
  @Input() items: any[]; // TO DO AN have to implement Namespace interface Item with field label, value

  constructor() { 
    super();
  }

  ngOnInit() {
  }

}
