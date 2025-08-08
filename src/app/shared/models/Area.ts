import {BaseModel} from './BaseModel';

export class Area extends BaseModel{
    public AreaId: number;
    public AreaCode:string;
    public AreaName:string;
    public AreaCityId: number;
    public AreaIsActive:boolean;
    public AreaAddBy : number;
    public AreaAddTime : Date;
    public AreaEditBy : number;
    public AreaEditTime : Date;


    public label:string;
    public value:number;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.AreaId = obj && obj.AreaId || null;
        this.AreaCode = obj && obj.AreaCode || null;
        this.AreaName = obj && obj.AreaName || null;
        this.AreaCityId = obj && obj.AreaCityId || null;
        this.AreaIsActive = obj && obj.AreaIsActive == 1 || false;

        this.AreaAddBy = obj && obj.AreaAddBy || null;
        this.AreaAddTime = obj && obj.AreaAddTime || null;
        this.AreaEditBy = obj && obj.AreaEditBy || null;
        this.AreaEditTime = obj && obj.AreaEditTime || null;        

        this.label = this.AreaName;
        this.value = this.AreaId;
        //this.label = obj && obj.label || null;
        
        
    }

    getKeyFieldName():string{
        return "AreaId";
    }

    public static bodyToObjectArray(body)
    {
        var areaList:Area[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var area = Area.bodyToObject(body[i]);
            areaList.push(area);
        }
        return areaList;
    }

    public static bodyToObject(res){
        if(!res){
            return null;
        }
        return new Area(res);
    }    
    
}