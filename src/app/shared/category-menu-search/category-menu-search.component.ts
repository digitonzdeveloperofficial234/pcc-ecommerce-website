import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges,
  Output,
  OnChanges,
} from "@angular/core";
import { SystemUser, CartDetail, Item, ItemClass } from "src/app/shared/models";
import { Router } from "@angular/router";
import {
  CustomerService,
  CartService,
  ItemClassService,
} from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { NavbarService } from "src/app/pages/nav-bar/nav-bar.service";
import { Filters } from "src/app/pages/shop-pcg/shop.component";

@Component({
  selector: "category-menu-search",
  templateUrl: "./category-menu-search.component.html",
  styleUrls: ["./category-menu-search.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class CategoryMenuSearchComponent extends BasePageComponent
  implements OnInit, OnChanges {
  @Input() itemClassesOnSearch: any[];
  @Input() selectedItemClassesOnSearch: any[];
  @Input() maxHeight?: string = "250px";
  @Input() showMegaMenu? = false;

  @Output() onItemClassItemClicked = new EventEmitter();
  @Output() onClose = new EventEmitter();
  @Output() onCurrentSelectedItemClicked = new EventEmitter();

  currentSelectedItemClass = null;

  limitedCategories: any[];
  toggleExpandIcon: boolean = true;

  filter: Filters = {
    label: null,
    value: null,
    filterType: null,
    description: null,
  };

  itemClasses: any[] = [];

  constructor() {
    super();
  }

  ngOnInit() {}

  // tslint:disable-next-line:use-lifecycle-interface
  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.itemClassesOnSearch) {
      this.itemClassesOnSearch = changes.itemClassesOnSearch.currentValue;
    }

    if (changes && changes.selectedItemClassesOnSearch) {
      this.selectedItemClassesOnSearch =
        changes.selectedItemClassesOnSearch.currentValue;
      if (
        this.selectedItemClassesOnSearch &&
        this.selectedItemClassesOnSearch.length == 0
      ) {
        this.itemClasses = [];
      }
      this.addCheckStatus();
    }
  }

  addCheckStatus() {
    this.selectedItemClassesOnSearch.map((itemClass) => {
      itemClass["itemCheckbox"] = true;
      return itemClass;
    });
  }

  itemClassSelected(itemClasses: any[]) {
    const selectedClasses = itemClasses.filter(
      (itemClass) =>
        itemClass.ItemItemClassId !== null &&
        itemClass.ItemItemClassId !== undefined
    );
    this.onItemClassItemClicked.emit(selectedClasses);
  }

  selectedItemClassClicked(selectedItemClass: any) {
    // this.itemClasses = this.selectedItemClassesOnSearch.filter(x => x["ItemItemClassId"] != selectedItemClass["ItemItemClassId"]);
    // this.itemClassSelected(this.itemClasses);
    
    const index = this.selectedItemClassesOnSearch.findIndex(
      (x) => x["ItemItemClassId"] == selectedItemClass["ItemItemClassId"]
    );
    let tempList = this.selectedItemClassesOnSearch;
    if (index > -1) {
      if (index == 0) {
        tempList = [];
      } else {
        for (let i = 0; i < this.selectedItemClassesOnSearch.length; i++) {
          tempList.splice(index, 1);
        }
      }

      this.itemClasses = this.selectedItemClassesOnSearch = tempList;
      this.itemClassSelected(this.itemClasses);
    }
  }

  onCloseMenu() {
    this.onClose.emit();
    this.showMegaMenu = false;
  }
}
