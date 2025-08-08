import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
} from "@angular/core";
import { SystemUser, Supplier } from "src/app/shared/models";
import { Router } from "@angular/router";
import { CustomerService, SupplierService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { SelectItem } from 'primeng/api';


@Component({
  selector: "vendor",
  templateUrl: "./vendor.component.html",
  styleUrls: ["./vendor.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class VendorComponent extends BasePageComponent implements OnInit {
  record: Supplier;
  name: string = "";
  options: SelectItem[] = [
    { label: "I want to Supply", value: 1 },
    { label: "I want to Purchase in Bulk", value: 2 },
  ];
  constructor(protected supplierService: SupplierService) {
    super();
  }
  ngOnInit() {
    this.setNewSupplier();
  }

  async addVendor() {
    let response = await this.supplierService.create(this.record);
    if (response) {
      this.messageService.add({
        key: "vendor",
        severity: "success",
        summary: "Detail sent Successfully!",
        detail: "",
      });
      this.setNewSupplier();
    } else {
      this.messageService.add({
        key: "vendor",
        severity: "error",
        summary: "Error!",
        detail: "Error in sending detail.",
      });
    }
  }

  setNewSupplier() {
    this.record = new Supplier();
    this.record.SupplierCode = "001";
    this.record['tempfield2']="";
  }
}
