import {BaseModel} from './BaseModel';

export class Manufacturer extends BaseModel{
    public ManufacturerId: number;
    public ManufacturerCode:string;
    public ManufacturerName:string;
    public ManufacturerAddBy : number;
    public ManufacturerAddTime : Date;
    public ManufacturerEditBy : number;
    public ManufacturerEditTime : Date;
  disabled: boolean;
    //label: any;
    public label:string;
    public value:any;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.ManufacturerId = obj && obj.ManufacturerId || null;
        this.ManufacturerCode = obj && obj.ManufacturerCode || null;
        this.ManufacturerName = obj && obj.ManufacturerName || null;
        this.ManufacturerAddBy = obj && obj.ManufacturerAddBy || null;
        this.ManufacturerAddTime = obj && obj.ManufacturerAddTime || null;
        this.ManufacturerEditBy = obj && obj.ManufacturerEditBy || null;
        this.ManufacturerEditTime = obj && obj.ManufacturerEditTime || null;
        
        this.label = this.ManufacturerName;
        this.value = this.ManufacturerId;
    }

    getKeyFieldName():string{
        return "ManufacturerId";
    }

    public static bodyToObjectArray(body)
    {
        var list:Manufacturer[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var manufacturer = Manufacturer.bodyToObject(body[i]);
            list.push(manufacturer);
        }
        return list;
    }

    public static bodyToObject(res){
        return new Manufacturer(res);
    }
 
    
    getFieldsForLabel():string[]{
        return ["ManufacturerId", "ManufacturerCode","ManufacturerName"];
    }

    isFieldCentrallyManaged(field):Boolean{
        return ["ManufacturerId", "ManufacturerCode","ManufacturerName"].includes(field);
    }
}