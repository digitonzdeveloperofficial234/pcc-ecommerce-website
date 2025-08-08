import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges,
  Output,
} from "@angular/core";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { Customer, CustomerShopingListDetail } from "../models";
import { CommonData } from "src/app/services/CommonData.service";
import { CustomerService } from "src/app/services";

@Component({
  selector: "shopping-item",
  templateUrl: "./shopping-item.component.html",
  styleUrls: ["./shopping-item.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ShoppingItemComponent extends BasePageComponent implements OnInit {
  @Input() displayShoppingItemForm = false;
  @Input() customerShopingListDetails: CustomerShopingListDetail[] = [];
  @Output() onClose = new EventEmitter();

  constructor(protected customerService: CustomerService) {
    super();
  }
  ngOnInit() {}

  onHide() {
    this.onClose.emit();
  }


  incrementItemCount(index) {
    if (index >= 5 || index >= this.customerShopingListDetails.length - 1) {
      this.insertItem();
    }
  }
  insertItem() {
    this.customerShopingListDetails.push(new CustomerShopingListDetail());
  }

  setFocusToNextControl(i) {
    document.getElementById(`input${i + 1}`).focus();
  }

}
