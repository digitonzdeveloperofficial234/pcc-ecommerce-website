  
export interface TableDataCol {
    Label: string;
    Name: string;
    allowIcon?: boolean;
    allowStyle?: boolean;
    icon?: string;
    width?: string;
    align?: string;
    fieldType?: string;
    fontSize?: string;
    isLOV?: boolean;
    LOVs?: any[];
    filterList?: any[];
  }
  
  export class TableDataCols implements TableDataCol{
    Label: string;
    Name: string;
    allowIcon?: boolean;
    allowStyle?: boolean;
    icon?: string;
    width?: string;
    align?: string;
    fieldType?: string;
    fontSize?: string;
    isLOV?: boolean;
    LOVs?: any[];
    filterList?: any[];


    constructor(obj?: any) {
      this.initialize(obj);
    }

    initialize(obj) {
        this.Label = obj && obj.Label || null;
        this.Name = obj && obj.Name || null;
        this.allowIcon = obj && obj.allowIcon || false;
        this.allowStyle = obj && obj.allowStyle || null;
        this.icon = obj && obj.icon || null;
        this.width = obj && obj.width || null;
        this.align = obj && obj.align || null;
        this.fieldType = obj && obj.fieldType || null;
        this.fontSize = obj && obj.fontSize || null;
      }
  }