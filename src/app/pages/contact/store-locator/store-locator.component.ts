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
  templateUrl: "./store-locator.component.html",
  styleUrls: ["../contact.component.scss"],
  encapsulation: ViewEncapsulation.None,
})
export class StoreLocatorComponent extends BasePageComponent implements OnInit {
  cities: Location[] = [];
  stores: Location[] = [];
  storeLocations: any[] = [];
  constructor(private locationService: LocationService) {
    super();
  }
  ngOnInit() { 
    this.loadLists();
  }

  async loadLists() {
    this.cities = await this.locationService.getAllByLevel(2,1);
    this.stores = await this.locationService.getAllByLevel(3, null);
    this.formulateStoreLocations();
  }

  formulateStoreLocations() {
    if (this.cities) {
      this.cities.forEach(city => {
        const matchCityStores = this.stores.filter(store => store.LocationParentId == city.LocationId);
        if (matchCityStores && matchCityStores.length > 0) {
          this.storeLocations.push(
            {
              city: city.LocationName,
              stores: matchCityStores,
              isOpened: false
            }
          );
        }
      });
    }
  }
}
