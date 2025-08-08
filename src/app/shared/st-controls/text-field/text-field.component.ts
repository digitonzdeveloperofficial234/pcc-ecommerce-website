import { Component, Input, OnInit, OnChanges, SimpleChanges, SimpleChange, Output } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { EventEmitter } from '@angular/core';
import { PaginationData } from '../../utility/response';
import { BasePageComponent } from '../../base.page.component';

@Component({
  selector: 'st-text-field',
  templateUrl: './text-field.component.html',
  styleUrls: ['./text-field.component.scss']
})

export class StTextFieldComponent extends BasePageComponent implements OnInit {
  @Input() field: any;
  @Input() placeholder?: any = '';
  @Output() inputFieldValueChange: EventEmitter<string> = new EventEmitter<string>();
  
  constructor() { 
    super();
  }
  
  ngOnInit() { }

  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.field) {
      
    }
    
  }
  
}
