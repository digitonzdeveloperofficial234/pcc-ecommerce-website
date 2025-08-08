import {
  Component,
  OnInit,
  ViewEncapsulation,
  EventEmitter,
  Input,
  SimpleChanges
} from "@angular/core";
import { LazyLoadEvent } from 'primeng/api';
import { environment } from "src/environments/environment";
import { ItemClassService } from "src/app/services";
import { CommonData } from "src/app/services/CommonData.service";
import { BasePageComponent } from "../../base.page.component";
import { Router } from "@angular/router";

@Component({
  selector: "item-class-panel-v1",
  templateUrl: "./item-class-panel-v1.component.html",
  styleUrls: ["./item-class-panel-v1.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class ItemClassPanelV1Component extends BasePageComponent
  implements OnInit {
  show = false;
  disabled = false;
  @Input() itemClasses: any[];
  serverPath = environment.serverAPIURL;
  uploadedFiles: any[] = [];
  token = "";

  collapsed = true;

  constructor(private router: Router) {
    super();
  }

  ngOnInit() {
    this.token = CommonData.getCurrentToken();
    this.concatSubItemClass();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.itemClasses) {
      this.itemClasses = changes.itemClasses.currentValue;
      this.concatSubItemClass();
    }
  }

  concatSubItemClass() {
    if (this.itemClasses) {
      this.itemClasses.forEach(itemClass => {
        itemClass["subItemClasses"] = "";
        itemClass["expandPanel"] = false;
        itemClass.children.forEach(child => {
          itemClass["subItemClasses"] += `${child.ItemClassName}, `;
        });
      });
      console.log(this.itemClasses);
    }
  }
  onItemClassClicked(subItemClass, itemClass) {
    const url = `shop/item-class`;
    let route = this.router.config.find(r => r.path === "shop/item-class");
    route.data = {
      itemClassId: itemClass.ItemClassId,
      itemClassName: itemClass.ItemClassName,
      subItemClassId: subItemClass.ItemClassId,
      subItemClassName: subItemClass.ItemClassName,
      itemClassLevel: 3
    };
    this.router.navigateByUrl(url);
  }
}
