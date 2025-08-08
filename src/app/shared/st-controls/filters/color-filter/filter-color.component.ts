import { Component, OnInit, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'filter-color',
  templateUrl: './filter-color.component.html',
  styleUrls: ['./filter-color.component.scss'],
  encapsulation: ViewEncapsulation.Emulated
})
export class FilterColorComponent implements OnInit {
  @Input() filterColors: any;
  constructor() { }

  ngOnInit() {
  
  }

}
