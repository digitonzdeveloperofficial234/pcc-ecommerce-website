import { Component, Input, OnInit, OnChanges, SimpleChanges, SimpleChange, Output } from '@angular/core';
import { LazyLoadEvent } from 'primeng/api';
import { EventEmitter } from '@angular/core';
import { PaginationData } from '../../utility/response';
import { BasePageComponent } from '../../base.page.component';

@Component({
  selector: 'st-password-field',
  templateUrl: './password-field.component.html',
  styleUrls: ['./password-field.component.scss']
})

export class StPasswordFieldComponent extends BasePageComponent implements OnInit {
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
