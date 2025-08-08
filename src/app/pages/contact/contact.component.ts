import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
} from "@angular/core";
import { SystemUser, Location } from "src/app/shared/models";
import { Router, ActivatedRoute } from "@angular/router";
import { CustomerService, ContactUsService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from "src/app/shared/base.page.component";
import { ContactUs } from "src/app/shared/models/ContactUs";

import { LocationService } from "src/app/services/LocationService";

@Component({
  selector: "contact",
  templateUrl: "./contact.component.html",
  styleUrls: ["./contact.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class ContactComponent extends BasePageComponent implements OnInit {
  contactForm: ContactUs;
  stores: Location[] = [];
  constructor(
    private activeRoute: ActivatedRoute,
    private locationService: LocationService,
    private contactUsService: ContactUsService,
    private router: Router
  ) {
    super();
  }
  ngOnInit() {
    this.contactForm = new ContactUs();
    this.activeRoute.params.subscribe((data) => {
      if (data && data.id) {
        this.contactForm.ContactUsContactUsTypeId = +data.id;
      }
    });
    this.loadLists();
  }

  async loadLists() {
    this.stores = await this.locationService.getAllByLevel(3, null);
  }

  getTitle() {
    if (this.contactForm && this.contactForm.ContactUsContactUsTypeId == 1)
      return "Contact Us Form";
    if (this.contactForm && this.contactForm.ContactUsContactUsTypeId == 2)
      return "Complaint Us Form";
    if (this.contactForm && this.contactForm.ContactUsContactUsTypeId == 3)
      return "Suggestion Form";
    if (this.contactForm && this.contactForm.ContactUsContactUsTypeId == 4)
      return "Wishlist Form";
  }

  async contactUs() {
    if (!this.contactForm.ContactUsContactUsTypeId) {
      this.messageService.add({
        key: "contact",
        severity: "error",
        summary: "Error",
        detail: "Contact form id is required!.",
      });
      return;
    }

    if (!this.contactForm.ContactUsName) {
      this.messageService.add({
        key: "contact",
        severity: "error",
        summary: "Error",
        detail: "Contact form Name is required!.",
      });
      return;
    }

    if (!this.contactForm.ContactUsMobileNumber) {
      this.messageService.add({
        key: "contact",
        severity: "error",
        summary: "Error",
        detail: "Mobile number is required!.",
      });
      return;
    }

    if (!this.contactForm.ContactUsEmail) {
      this.messageService.add({
        key: "contact",
        severity: "error",
        summary: "Error",
        detail: "Email is required!.",
      });
      return;
    }

    if (!this.contactForm.ContactUsMessage) {
      this.messageService.add({
        key: "contact",
        severity: "error",
        summary: "Error",
        detail: "Message is required!.",
      });
      return;
    }

    if (!CommonData.isValidEmail(this.contactForm.ContactUsEmail)) {
      this.messageService.add({
        key: "contact",
        severity: "error",
        summary: "Error",
        detail: "Invalid email address",
      });
      return;
    }
    
    let response = await this.contactUsService.create(this.contactForm);
    if (response) {
      // this.messageService.add({
      //   key: "contact",
      //   severity: "success",
      //   summary: "Success",
      //   detail: "Contact form is submitted!.",
      // });
      // this.contactForm = new ContactUs(
      //   this.contactForm.ContactUsContactUsTypeId
      // );
      this.router.navigate(["/order-message",response]);
    } else {
      this.messageService.add({
        key: "contact",
        severity: "error",
        summary: "Error",
        detail: "Contact form not submitted!.",
      });
    }
  }
}
