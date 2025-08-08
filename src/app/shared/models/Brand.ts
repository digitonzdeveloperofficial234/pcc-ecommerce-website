import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class Brand extends BaseModel{

   public BrandId:number;
   public BrandCode:string;
   public BrandName:string;
   public BrandMapName:string;
   public BrandAddBy:number;
   public BrandAddTime:Date;
   public BrandEditBy:number;
   public BrandEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.BrandId = obj && obj.BrandId || null;
       this.BrandCode = obj && obj.BrandCode || null;
       this.BrandName = obj && obj.BrandName || null;
       this.BrandMapName = obj && obj.BrandMapName || null;
       this.BrandAddBy = obj && obj.BrandAddBy || null;
       this.BrandAddTime = obj && obj.BrandAddTime && new Date(obj.BrandAddTime) || null;
       this.BrandEditBy = obj && obj.BrandEditBy || null;
       this.BrandEditTime = obj && obj.BrandEditTime && new Date(obj.BrandEditTime) || null;
}

    getKeyFieldName():string{
        return "BrandId";
    }


    public static bodyToObjectArray(body){
        var list:Brand[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var brand = Brand.bodyToObject(body[i]);
            list.push(brand);
        }
        return list;
    }

    public static bodyToObject(res){
        return new Brand(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("BrandName", "BrandName", true),

        ]
    }    

}

