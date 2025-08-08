import { Component, ViewContainerRef, OnInit, forwardRef, ViewChild, ElementRef, Input } from '@angular/core';
import { FormGroup, ControlValueAccessor, NG_VALUE_ACCESSOR, DefaultValueAccessor } from '@angular/forms';
import { createCustomInputControlValueAccessor, FAutoCompleteComponent } from '../f-auto-complete-base.component';
import { Item } from '../models';
import { ItemService } from 'src/app/services';

export const DEFAULT_VALUE_ACCESSOR: any = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => DefaultValueAccessor),
  multi: true
};
@Component({
  selector: 'f-item-code-name',
  // styleUrls: ['f-item-code-name.component.scss'],
  template: `
  <p-autoComplete
       
    [(ngModel)]="model" (onSelect)="onSelect($event)"
    (onBlur)="onBlured()"
    (onKeyUp)="onKeyUped($event)"
    [suggestions]="ItemFilteredList" (completeMethod)="filterItems($event)"
    [style]="style"
    [inputStyle]="inputStyle"
    [inputId]="inputId"
    [inputStyleClass]="inputStyleClass"  
    [ngModelOptions]="{standalone: true}"
    [forceSelection]="false" field="ItemName" required
    [autoHighlight]="false"
    [disabled]="disabled"
    [minLength]="1" placeholder="Enter a keyword to find product" >
    <ng-template let-item pTemplate="item">
      <div class="ui-helper-clearfix" style="border-bottom:1px solid #D5D5D5">
        <div  class="list-style">
        <img src="assets/images/item-default.jpeg" width="10%">  
        {{item.ItemName}}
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
  
  providers: [createCustomInputControlValueAccessor(FItemCodeNameComponent)],
  styleUrls:['./f-item-code-name.component.scss']  
})

export class FItemCodeNameComponent extends FAutoCompleteComponent {

//export class FItemComponent implements OnInit, ControlValueAccessor {
  @ViewChild(ElementRef) inputRef: ElementRef;

  // model:any;

  // @Input()
  // style:any;
  // @Input()
  // inputStyle:any;
  // @Input()
  // inputStyleClass:any;
  ItemFilteredList:any[] = [];
  ItemFilteredListBackup:any[] = [];
  ItemLastSearchedStringServer:string = "";
  // The internal data model
  //public innerValue: any = '';
  // Placeholders for the callbacks which are later provided
    // by the Control Value Accessor

  @Input()
  itemList:Item[];

  @Input()
  isCodeOnly:boolean;

  @Input()
  isNameOnly:boolean;


  constructor(public itemService:ItemService ){
    super();
  }
  async ngOnInit() {
    await super.ngOnInit();
  }


  async filterItems(event) {
    //console.log(event);

    if(this.itemList){
      console.log("filterItemsFromList");
      await this.filterItemsFromList(event)
    }else{
      console.log("filterItemsRemoteWithCache");
      await this.filterItemsRemoteWithCache(event)
    }
  }
  

  async filterItemsRemoteWithCache(event){
    if(!event.query || event.query.toString().length == 0){
      this.ItemFilteredList = [""];
      return;
    }
    let searchString = event.query.toString().toLowerCase();
    //console.log(searchString);
    //console.log(this.ItemLastSearchedStringServer.substr(0,1));
    if(this.ItemLastSearchedStringServer == "" || searchString.substr(0,1) != this.ItemLastSearchedStringServer.substr(0,1)){

      this.itemService.searchAll(searchString,"NAME", 10)
      .then(async (x) => {
        //console.log("Server");
        this.ItemLastSearchedStringServer = searchString;

        let mList:any[] = [];
        //console.log(x);
        for(let i = 0; i < x.length; i++) {
          //mList.push(x[i].ItemName);
          if(await this.isItemEligible(x[i], searchString)){
            //this.ItemFilteredList.push(x);
            mList.push(x[i]);
          }
  
        }
        this.ItemFilteredList = mList;
        this.ItemFilteredListBackup = this.ItemFilteredList;
        //console.log(this.ItemFilteredList);
      })

    }else{
      this.ItemFilteredList = null;
      this.ItemFilteredList = new Array();
      this.ItemFilteredListBackup.forEach(async (x:Item) => {
        //console.log(searchString);
        //console.log(x.ItemName.substr(0, searchString.length));
        // if(x.ItemName.substr(0, searchString.length).toLowerCase() == searchString || 
        //   (x.ItemCode && x.ItemCode.substr(0, searchString.length).toLowerCase() == searchString)){
        //   this.ItemFilteredList.push(x);
        // }



        // if(x.ItemName.toLowerCase().search(searchString) > -1 || 
        //   (x.ItemCode && x.ItemCode.toLowerCase().search(searchString) > -1)){
        //   this.ItemFilteredList.push(x);
        // }

        if(await this.isItemEligible(x, searchString)){
          this.ItemFilteredList.push(x);
        }

      });
      //console.log(this.ItemFilteredList);
    }
      
  }

  async filterItemsFromList(event){

    //console.log(event);

    let searchString = event.query.toString().toLowerCase();
    this.ItemFilteredList = [];
    if(!this.itemList){
      return null;
    }

    this.itemList.forEach(async (x:Item) => {
      if(await this.isItemEligible(x,searchString)){
        this.ItemFilteredList.push(x);
      }
    });

  }


  async isItemEligible(item, searchString){
    //console.log(item);
    if(this.isCodeOnly){
      if((item.ItemCode && item.ItemCode.toLowerCase().search(searchString) > -1)){
        return true;
      }else{
        return false;
      }
    }


    if(this.isNameOnly){
      if((item.ItemName && item.ItemName.toLowerCase().search(searchString) > -1)){
        return true;
      }else{
        return false;
      }
    }

    if((item.ItemName && item.ItemName.toLowerCase().search(searchString) > -1) || 
      ((item.ItemCode && item.ItemCode.toLowerCase().search(searchString) > -1))){
        return true;
    }

    return false;
  }
  
}
