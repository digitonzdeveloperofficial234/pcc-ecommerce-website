import { Component, Input, OnInit, OnChanges, SimpleChanges, SimpleChange, Output } from '@angular/core';
import { LazyLoadEvent, SelectItem } from 'primeng/api';
import { EventEmitter } from '@angular/core';
import { PaginationData } from '../../utility/response';
import { BasePageComponent } from '../../base.page.component';

@Component({
  selector: 'st-select-field',
  templateUrl: './select-field.component.html',
  styleUrls: ['./select-field.component.scss']
})

export class StSelectFieldComponent extends BasePageComponent implements OnInit {
  @Input() field: any;
  @Input() options: SelectItem[];
  @Output() inputFieldValueChange: EventEmitter<any> = new EventEmitter<any>();
  
  constructor() { 
    super();
  }
  
  ngOnInit() { }

  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.field) {
      
    }
    
  }
  
}
