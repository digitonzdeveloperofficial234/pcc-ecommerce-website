// import {
//   Component,
//   OnInit,
//   ViewEncapsulation,
//   EventEmitter,
//   Input,
//   SimpleChanges,
//   Output,
//   OnChanges,
//   ElementRef
// } from "@angular/core";
// import { SystemUser, CartDetail, Item, ItemClass } from "src/app/shared/models";
// import { Router } from "@angular/router";
// import { CustomerService, CartService, ItemClassService } from "src/app/services";
// import { CommonData } from "src/app/services/CommonData.service";
// import { BasePageComponent } from 'src/app/shared/base.page.component';
// import { NavbarService } from 'src/app/pages/nav-bar/nav-bar.service';

// @Component({
//   selector: "navbar4",
//   templateUrl: "./navbar4-mobile.component.html",
//   styleUrls: ["./navbar4-mobile.component.scss"],
//   encapsulation: ViewEncapsulation.None,

//   host: {
//     '(document:click)': 'onClick($event)',
//   },
// })
// export class Navbar4Component extends BasePageComponent implements OnInit, OnChanges  {
//   @Input() itemClasses: any[] = [];
//   // itemClasses: any[] = [];
//   navbarColor = "";
//   constructor(
//     private router : Router,
//     public navbarService: NavbarService,
//     private itemClassService: ItemClassService,
//     private _eref: ElementRef,  
//   ) {
//     super();
//   }
//   ngOnInit() { 
//     this.navbarColor =
//       "navbar navbar-expand-lg navbar-dark  lighten-1 sticky-top "; // +
//       // this.stPrimaryLightColor1;
//   }

//   ngOnChanges(changes: SimpleChanges) {
//     if (changes && changes.itemClasses && changes.itemClasses.currentValue) {
//       this.itemClasses =  changes.itemClasses.currentValue;
//     }
//   }


//   level2Items: any[] = [];
//   listBackgroundColor: string = this.stPrimaryDarkHexColor4;
//   isShowLevel3 = false;
//   level3BackgroundColor: string = this.stPrimaryDarkHexColor4;
//   level3Items: any[] = []; 
//   isShowLevel4 = false;
//   level4Items: any[] = []; 

//   currentLevel2SelectedItem: ItemClass = null;
//   currentLevel3SelectedItem: ItemClass = null;

//   showMegaMenu = false;

//   setLevel3List(item) {
//     this.currentLevel2SelectedItem = item;
//     this.level3Items = item.children;
//     this.isShowLevel3 = true;
//     this.resetLevel4();
//   }


//   resetLevel3() {
//     this.isShowLevel3 = false;
//     this.level3Items = [];
//   }

//   setLevel4List(item) {
//     console.log(item);
//     this.currentLevel3SelectedItem = item;
//     this.level4Items = item.children;
//     this.isShowLevel4 = true;
//   }
  
//   resetLevel4() {
//     this.currentLevel3SelectedItem = null;
//     this.isShowLevel4 = false;
//     this.level4Items = [];
//   }

//   adjustColor(itemClass: ItemClass, items: ItemClass[]) {
//     items.map(x => {
//       if (x.ItemClassId != itemClass.ItemClassId) {
//         x["backgroundColor"] = null;
//         x["color"] = null;
//       }
//       return x;
//     });
//         itemClass["color"] = "#fff";
//         itemClass["backgroundColor"]= this.listBackgroundColor; 
//   }


//   itemClassSelected(itemClass: ItemClass, level: 2 | 3 | 4 ) {
//     let url = '';
//     if (this.router.url === '/shop/item-class') {
//       url = `shop`;
//     } else {
//       url = `shop/item-class`;
//     }
//     let route = this.router.config.find(r => r.path === url);
//     route.data = {
//       itemClassId: level == 2 ? this.currentLevel2SelectedItem.ItemClassId : null,
//       itemClassName: level == 2 ? this.currentLevel2SelectedItem.ItemClassName : null,
//       subItemClassId: level == 3 ? this.currentLevel3SelectedItem.ItemClassId : null,
//       subItemClassName: level == 3 ? this.currentLevel3SelectedItem.ItemClassName : null,
//       subItemLevel4ClassId: level == 4 ? itemClass.ItemClassId : null,
//       subItemLevel4ClassName: level == 4 ? itemClass.ItemClassName : null,
//       // itemClassLevel: 4
//     };
//     console.log(route.data);
//     this.showMegaMenu = false;
//     this.resetMenu();
//     this.router.navigateByUrl(url);
//   }

//   resetMenu() {
//     if(!this.showMegaMenu) {
//       this.level3Items = [];
//       this.level4Items = [];
//       this.currentLevel2SelectedItem = null;
//       this.currentLevel3SelectedItem = null;
//     }
//   }

//   onClick(event) {
//     if (!this._eref.nativeElement.contains(event.target)) {
//       this.showMegaMenu = false;
//       this.resetMenu();
//     }
//       // or some similar check
//    }
// }