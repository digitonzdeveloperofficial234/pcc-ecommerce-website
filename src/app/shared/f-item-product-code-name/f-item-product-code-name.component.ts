import { Component, ViewContainerRef, OnInit, forwardRef, ViewChild, ElementRef, Input } from '@angular/core';
import { FormGroup, ControlValueAccessor, NG_VALUE_ACCESSOR, DefaultValueAccessor } from '@angular/forms';
import { FAutoCompleteComponent, createCustomInputControlValueAccessor } from '../f-auto-complete-base.component';
import { ItemProduct } from '../models';
import { ItemProductService } from 'src/app/services';

export const DEFAULT_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DefaultValueAccessor),
  multi: true
};
@Component({
  selector: 'f-item-product-code-name',
  // styleUrls: ['f-item-product-code-name.component.scss'],
  template: `
  <p-autoComplete
    [(ngModel)]="model"
    (onSelect)="onSelect($event)"
    (onBlur)="onBlured()"
    [suggestions]="ItemProductFilteredList" (completeMethod)="filterItemProducts($event)"
    [style]="style"
    [inputStyle]="inputStyle"
    [inputId]="inputId"
    [inputStyleClass]="inputStyleClass"  
    [ngModelOptions]="{standalone: true}"
    [forceSelection]="false" 
    [field]="field"
    required
    [autoHighlight]="true"
    [disabled]="disabled"
    [minLength]="1" placeholder="Enter keyword to search item" >
    <ng-template let-itemProduct pTemplate="itemProduct">
      <div class="ui-helper-clearfix" style="border-bottom:1px solid #D5D5D5">
        <div style="font-size:12px;font-weight: bold;float:left;margin:0px 0px 0 0" [ngStyle]="{'color':'#000'}">
          <span *ngIf="field=='ItemProductCode'">
            {{itemProduct.ItemProductCode}}
          </span>
          <span *ngIf="field=='ItemName'" >
            {{itemProduct.ItemName}}
          </span>
          <span *ngIf="!field" >
            {{itemProduct.ItemProductCode}} - {{itemProduct.ItemName}}
          </span>
        </div>
      </div>
    </ng-template>
  </p-autoComplete>
  `,
  // providers: [{
  //   provide: NG_VALUE_ACCESSOR,
  //   useExisting: FItemComponent,
  //   multi: true
  // }]
  
  providers: [createCustomInputControlValueAccessor(FItemProductCodeNameComponent)]  
})

export class FItemProductCodeNameComponent extends FAutoCompleteComponent {

//export class FItemComponent implements OnInit, ControlValueAccessor {
  @ViewChild(ElementRef) inputRef: ElementRef;

  // model:any;

  // @Input()
  // style:any;
  // @Input()
  // inputStyle:any;
  // @Input()
  // inputStyleClass:any;
  ItemProductFilteredList:any[] = [];
  ItemProductFilteredListBackup:any[] = [];
  ItemLastSearchedStringServer:string = "";
  // The internal data model
  //public innerValue: any = '';
  // Placeholders for the callbacks which are later provided
    // by the Control Value Accessor

  @Input()
  itemProductList:ItemProduct[];

  @Input()
  field:string="ItemProductCode";

  // @Input()
  // isShowCodeOnly:boolean;

  // @Input()
  // isShowNameOnly:boolean;


  constructor(public itemProductService:ItemProductService ){
    super();
  }
  async ngOnInit() {
    await super.ngOnInit();
  }


  async filterItemProducts(event) {
    //console.log(event);

    if(this.itemProductList){
      console.log("filterItemProductsFromList");
      await this.filterItemProductsFromList(event)
    }else{
      console.log("filterItemProductsRemoteWithCache");
      await this.filterItemProductsRemoteWithCache(event)
    }

    //console.log(this.ItemProductFilteredList);
  }
  

  async filterItemProductsRemoteWithCache(event){
    if(!event.query || event.query.toString().length == 0){
      this.ItemProductFilteredList = [""];
      return;
    }
    let searchString = event.query.toString().toLowerCase();
    //console.log(searchString);
    //console.log(this.ItemLastSearchedStringServer.substr(0,1));
    if(this.ItemLastSearchedStringServer == "" || searchString.substr(0,1) != this.ItemLastSearchedStringServer.substr(0,1)){

      this.itemProductService.searchAll(searchString,"NAME", 10)
      .then(async (x) => {
        //console.log("Server");
        this.ItemLastSearchedStringServer = searchString;

        let mList:any[] = [];
        //console.log(x);
        for(let i = 0; i < x.length; i++) {
          //mList.push(x[i].ItemName);
          if(await this.isItemEligible(x[i], searchString)){
            //this.ItemProductFilteredList.push(x);
            mList.push(x[i]);
          }
  
        }
        this.ItemProductFilteredList = mList;
        this.ItemProductFilteredListBackup = this.ItemProductFilteredList;
        //console.log(this.ItemProductFilteredList);
      })

    }else{
      this.ItemProductFilteredList = null;
      this.ItemProductFilteredList = new Array();
      this.ItemProductFilteredListBackup.forEach(async (x:ItemProduct) => {
        //console.log(searchString);
        //console.log(x.ItemName.substr(0, searchString.length));
        // if(x.ItemName.substr(0, searchString.length).toLowerCase() == searchString || 
        //   (x.ItemProductCode && x.ItemProductCode.substr(0, searchString.length).toLowerCase() == searchString)){
        //   this.ItemProductFilteredList.push(x);
        // }



        // if(x.ItemName.toLowerCase().search(searchString) > -1 || 
        //   (x.ItemProductCode && x.ItemProductCode.toLowerCase().search(searchString) > -1)){
        //   this.ItemProductFilteredList.push(x);
        // }

        if(await this.isItemEligible(x, searchString)){
          this.ItemProductFilteredList.push(x);
        }

      });
      //console.log(this.ItemProductFilteredList);
    }
      
  }

  async filterItemProductsFromList(event){

    //console.log(event);

    let searchString = event.query.toString().toLowerCase();
    this.ItemProductFilteredList = [];
    if(!this.itemProductList){
      return null;
    }

    this.itemProductList.forEach(async (x:ItemProduct) => {
      if(await this.isItemEligible(x,searchString)){
        this.ItemProductFilteredList.push(x);
      }
    });
    

  }


  async isItemEligible(itemProduct, searchString){
    //console.log(itemProduct);
    if(this.field == "ItemProductCode"){
      if((itemProduct.ItemProductCode && itemProduct.ItemProductCode.toLowerCase().search(searchString) > -1)){
        return true;
      }else{
        return false;
      }
    }


    if(this.field == "ItemName"){
      if((itemProduct.ItemName && itemProduct.ItemName.toLowerCase().search(searchString) > -1)){
        return true;
      }else{
        return false;
      }
    }

    if((itemProduct.ItemName && itemProduct.ItemName.toLowerCase().search(searchString) > -1) || 
      ((itemProduct.ItemProductCode && itemProduct.ItemProductCode.toLowerCase().search(searchString) > -1))){
        return true;
    }

    return false;
  }
  
}
