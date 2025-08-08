import { Component, OnInit, Output, Input, EventEmitter, ViewEncapsulation, SimpleChanges } from "@angular/core";
import { StTableBaseComponent } from '../st-table-base/st-table-base';
import { TableDataCols } from '../models';


@Component({
  selector: "st-simple-table",
  templateUrl: "st-simple-table.component.html",
  styles: [`
   .cms-green {
      color: #0fc763 !important;
  }

  .cms-red {
      color: red !important;
  }

    body .ui-table .ui-table-thead > tr > th, 
    body .ui-table .ui-table-tfoot > tr > td {
      padding: 0.2em 0.2em;
    }
    body .ui-table .ui-table-tbody > tr > td {
      padding: 0.6em 0.2em;
    }
   
   `],
  encapsulation: ViewEncapsulation.None
})
export class StSimpleTableComponent extends StTableBaseComponent {
  @Input() tableHeight?: string = "200px";
  @Input() tableHeaderFontSize?: any;
  @Input() tableHeaderBackgroundColor?: string; 
  @Input() tableHeaderForegroundColor?: string;
  @Input() tableFontSize?: any;
  @Input() oddRowBackgroundColor?: string;
  @Input() oddRowForegroundColor?: string;
  @Input() evenRowBackgroundColor?: string;
  @Input() evenRowForegroundColor?: string;

  @Output() onRowClick = new EventEmitter();

  selectedRecord: any;

  constructor() {
    super();
  }

  ngOnInit() {
   }

  ngOnChanges(changes: SimpleChanges) {
    if (changes && changes.data) {
      if (changes.data.currentValue) {
        this.data = changes.data.currentValue;
      }
    }

    if (changes && changes.tableHeight) {
      if (changes.tableHeight.currentValue) {
        this.tableHeight = changes.tableHeight.currentValue;
      }
    }

    if (changes && changes.isShowFooter) {
        this.isShowFooter = changes.isShowFooter.currentValue ? true : false;
    }
  }

  getHeaderStyle() {
    return  {
      'background-color': this.tableHeaderBackgroundColor,
      'color': this.tableHeaderForegroundColor,
      'font-size': this.tableHeaderFontSize + 'px',
    };
  }

  getStyle(record, index) {
    if (index % 2 == 0) {
      return  {
        'background-color': this.evenRowBackgroundColor,
        'color': this.evenRowForegroundColor,
        'font-size': this.tableFontSize + 'px',
      };
    } else {
      return  {
        'background-color': this.oddRowBackgroundColor,
        'color': this.oddRowForegroundColor,
        'font-size': this.tableFontSize + 'px',
      };
    }
  }

  getLabelFromLOV(rowData, col: TableDataCols) {
    if (!col || !col.isLOV || !col.LOVs || !col.LOVs.length) {
       return null;
    }
    let paramValue = rowData[col.Name];
    let item = col.LOVs.find(x => x.value == paramValue);
    if (!item) {
       return null;
    }
    return item.label;
 }

 rowClicked(rowData) {
  this.onRowClick.emit(rowData);
 }

}
