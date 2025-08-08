import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class City extends BaseModel{

   public CityId:number;
   public CityName:string;
   public CityCountryId:number;
   public CityRegionId:number;
   public CityLatitude:unknown;
   public CityDmaId:unknown;
   public CityLongitude:unknown;
   public CityTimeZone:string;
   public CityHour:string;
   public CityCode:string;
   public CityLatitude_Original:unknown;
   public CityLongitude_Original:unknown;
   public CityAddBy:number;
   public CityAddTime:Date;
   public CityEditBy:number;
   public CityEditTime:Date;

   public label: string;
    public value: number;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CityId = obj && obj.CityId || null;
       this.CityName = obj && obj.CityName || null;
       this.CityCountryId = obj && obj.CityCountryId || null;
       this.CityRegionId = obj && obj.CityRegionId || null;
       this.CityLatitude = obj && obj.CityLatitude || null;
       this.CityDmaId = obj && obj.CityDmaId || null;
       this.CityLongitude = obj && obj.CityLongitude || null;
       this.CityTimeZone = obj && obj.CityTimeZone || null;
       this.CityHour = obj && obj.CityHour || null;
       this.CityCode = obj && obj.CityCode || null;
       this.CityLatitude_Original = obj && obj.CityLatitude_Original || null;
       this.CityLongitude_Original = obj && obj.CityLongitude_Original || null;
       this.CityAddBy = obj && obj.CityAddBy || null;
       this.CityAddTime = obj && obj.CityAddTime && new Date(obj.CityAddTime) || null;
       this.CityEditBy = obj && obj.CityEditBy || null;
       this.CityEditTime = obj && obj.CityEditTime && new Date(obj.CityEditTime) || null;

       this.label = this.CityName;
       this.value = this.CityId;
}

    getKeyFieldName():string{
        return "CityId";
    }


    public static bodyToObjectArray(body){
        var list:City[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var city = City.bodyToObject(body[i]);
            list.push(city);
        }
        return list;
    }

    public static bodyToObject(res){
        return new City(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CityName", "CityName", true),

        ]
    }    

}

