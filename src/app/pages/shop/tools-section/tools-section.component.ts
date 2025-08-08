import { Component, OnInit } from '@angular/core';
import { ItemClassService } from 'src/app/services';
import { SelectItem } from 'primeng/api';
import { AppInjector } from 'src/app/app.module';

@Component({
  selector: 'tools-section',
  templateUrl: './tools-section.component.html',
  styleUrls: ['./tools-section.component.scss']
})
export class ToolsSectionComponent implements OnInit {
  colors = [ {label: 'Red', value: 'red'}, {label: 'Blue', value: 'blue'}, {label: 'Green', value: 'green'}];
  items = [ {label: 'Nike', value: 'Nike'}, {label: 'Adidas', value: 'Adidas'}, {label: 'CA', value: 'CA'}];
  itemClassService: ItemClassService;
  itemClassList: SelectItem[];

  constructor() {
    this.itemClassService = AppInjector.get(ItemClassService);
   }

  async ngOnInit() {
    this.itemClassList = [];
    this.itemClassList = await this.itemClassService.getSelectItems();
  }

}
