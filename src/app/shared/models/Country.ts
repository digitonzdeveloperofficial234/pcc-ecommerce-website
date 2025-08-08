import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class Country extends BaseModel{

   public CountryId:number;
   public CountryCode:string;
   public CountryName:string;
   public CountryFIPS104:string;
   public CountryISO2:string;
   public CountryInternet:string;
   public CountryISO3:string;
   public CountryISON:unknown;
   public CountryCapital:string;
   public CountryMapReference:string;
   public CountryNationalitySingular:string;
   public CountryNationalityPlural:string;
   public CountryCurrencyName:string;
   public CountryCurrencyCode:string;
   public CountryComment:string;
   public CountryPopulation:unknown;
   public CountryTitle:string;
   public CountryAddBy:number;
   public CountryAddTime:Date;
   public CountryEditBy:number;
   public CountryEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CountryId = obj && obj.CountryId || null;
       this.CountryCode = obj && obj.CountryCode || null;
       this.CountryName = obj && obj.CountryName || null;
       this.CountryFIPS104 = obj && obj.CountryFIPS104 || null;
       this.CountryISO2 = obj && obj.CountryISO2 || null;
       this.CountryInternet = obj && obj.CountryInternet || null;
       this.CountryISO3 = obj && obj.CountryISO3 || null;
       this.CountryISON = obj && obj.CountryISON || null;
       this.CountryCapital = obj && obj.CountryCapital || null;
       this.CountryMapReference = obj && obj.CountryMapReference || null;
       this.CountryNationalitySingular = obj && obj.CountryNationalitySingular || null;
       this.CountryNationalityPlural = obj && obj.CountryNationalityPlural || null;
       this.CountryCurrencyName = obj && obj.CountryCurrencyName || null;
       this.CountryCurrencyCode = obj && obj.CountryCurrencyCode || null;
       this.CountryComment = obj && obj.CountryComment || null;
       this.CountryPopulation = obj && obj.CountryPopulation || null;
       this.CountryTitle = obj && obj.CountryTitle || null;
       this.CountryAddBy = obj && obj.CountryAddBy || null;
       this.CountryAddTime = obj && obj.CountryAddTime && new Date(obj.CountryAddTime) || null;
       this.CountryEditBy = obj && obj.CountryEditBy || null;
       this.CountryEditTime = obj && obj.CountryEditTime && new Date(obj.CountryEditTime) || null;
}

    getKeyFieldName():string{
        return "CountryId";
    }


    public static bodyToObjectArray(body){
        var list:Country[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var country = Country.bodyToObject(body[i]);
            list.push(country);
        }
        return list;
    }

    public static bodyToObject(res){
        return new Country(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CountryCode", "CountryCode", true),
             new STField("CountryName", "CountryName", true),

        ]
    }    

}

