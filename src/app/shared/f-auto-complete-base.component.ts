import { Component, ViewContainerRef, OnInit, forwardRef, ViewChild, ElementRef, Input, Output, EventEmitter, Directive } from '@angular/core';
import { FormGroup, ControlValueAccessor, NG_VALUE_ACCESSOR, DefaultValueAccessor } from '@angular/forms';

export const DEFAULT_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DefaultValueAccessor),
  multi: true
};

export function createCustomInputControlValueAccessor(extendedInputComponent: any) {
  return {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => extendedInputComponent),
      multi: true
  };
}

@Directive()
export class FAutoCompleteComponent implements OnInit, ControlValueAccessor {
  @ViewChild(ElementRef) inputRef: ElementRef;

  model:any;

  @Input()
  isMultiSelect:boolean = false;
  
  @Input()
  includeNull:boolean = false;
  @Input()
  includeNullLabel:string = "All";
  @Input()
  style:any;
  @Input()
  inputStyle:any;
  @Input()
  inputStyleClass:any;
  @Input()
  disabled:boolean;
  @Input()
  editable:boolean;

  @Input()
  isShowCodeOnly:boolean;
  @Input()
  isShowNameOnly:boolean;


  @Input()
  inputId:string;

  @Input()
  placeholder:any;

  @Output()
  onBlur = new EventEmitter();

  @Output()
  onSelectionChanged = new EventEmitter();

  @Output()
  onClear = new EventEmitter();

  @Output()
  onEnterKeyUp = new EventEmitter();


  constructor(){
  }

  async ngOnInit() {
    

  }


  writeValue(obj: any): void {
    if (obj !== this.model) {
      this.model = obj;
    }
  }
  registerOnChange(fn: any): void {

    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
  }
  setDisabledState?(isDisabled: boolean): void {
  }

  onSelect($event){
    this.onChange($event);
    this.onSelectionChanged.emit(this.model);
  }

  onClearEvent($event){
    this.model = null;
    this.onChange(this.model);
    this.onSelectionChanged.emit(this.model);
  }


  protected onChange($event) {
  
    this.model = $event;
    
  }

  onBlured(){
    this.onBlur.emit();
  }

  onKeyUped($event) {
    if($event.key == "Enter" || $event.key == "enter" ) {
      this.onEnterKeyUp.emit(this.model);
    }
  }

    
  
}
