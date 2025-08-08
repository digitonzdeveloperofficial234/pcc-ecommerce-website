
export class ColumnFilter {
  fieldName:string
  value:any
  operator:string
  type:string

  constructor(fieldName, value, operator, type){
    this.fieldName = fieldName;
    this.value = value;
    this.operator = operator;
    this.type = type;
    if(!this.type){
      this.type = "string"
    }
  }

  // static getcolumnFilterData(columnFilterList:ColumnFilter[]):any{
  //   let columnFilterData = {};
  //   columnFilterList.forEach(x => {
  //       columnFilterData[x.fieldName] = x.value;
  //   });

  //   return columnFilterData;
    
  // }

}

  


