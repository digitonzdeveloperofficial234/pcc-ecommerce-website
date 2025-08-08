import { TableDataCols } from './TableDataCols';

export class TableData {
    cols: TableDataCols[];
    data: any[];
    isShowFooter: boolean;
    displayDialog: boolean;
    graphType: string;
    isShowTable: boolean;
    id: number;
    panelTitle?: string;

    isReorderable?: boolean;
    isResizable?: boolean;
    isResponsive?: boolean;

    constructor(obj?: any) {
        this.initialize(obj);
    }

    initialize(obj) {
        this.cols = obj && obj.cols || null;
        this.data = obj && obj.data || null;
        this.isShowFooter = obj && obj.isShowFooter || false;
        this.displayDialog = obj && obj.displayDialog || false;
        this.graphType = obj && obj.graphType || null;
        this.id = obj && obj.id || null;
        this.isShowTable = obj && obj.isShowTable || false;
        this.panelTitle = obj && obj.panelTitle || null;
        this.isReorderable = obj && obj.isReorderable || false;
        this.isResizable = obj && obj.isResizable || false;
        this.isResponsive = obj && obj.isResponsive || false;
    }
}
