import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class DefProductCombination extends BaseModel{

   public DefProductCombinationId:number;
   public DefProductCombinationDepartmentId:number;
   public DefProductCombinationCode:string;
   public DefProductCombinationName:string;
   public DefProductCombinationSortOrder:number;
   public DefProductCombinationComments:string;
   public DefProductCombinationAddBy:number;
   public DefProductCombinationAddTime:Date;
   public DefProductCombinationEditBy:number;
   public DefProductCombinationEditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.DefProductCombinationId = obj && obj.DefProductCombinationId || null;
       this.DefProductCombinationDepartmentId = obj && obj.DefProductCombinationDepartmentId || null;
       this.DefProductCombinationCode = obj && obj.DefProductCombinationCode || null;
       this.DefProductCombinationName = obj && obj.DefProductCombinationName || null;
       this.DefProductCombinationSortOrder = obj && obj.DefProductCombinationSortOrder || null;
       this.DefProductCombinationComments = obj && obj.DefProductCombinationComments || null;
       this.DefProductCombinationAddBy = obj && obj.DefProductCombinationAddBy || null;
       this.DefProductCombinationAddTime = obj && obj.DefProductCombinationAddTime && new Date(obj.DefProductCombinationAddTime) || null;
       this.DefProductCombinationEditBy = obj && obj.DefProductCombinationEditBy || null;
       this.DefProductCombinationEditTime = obj && obj.DefProductCombinationEditTime && new Date(obj.DefProductCombinationEditTime) || null;
}

    getKeyFieldName():string{
        return "DefProductCombinationId";
    }


    public static bodyToObjectArray(body){
        var list:DefProductCombination[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var defproductcombination = DefProductCombination.bodyToObject(body[i]);
            list.push(defproductcombination);
        }
        return list;
    }

    public static bodyToObject(res){
        return new DefProductCombination(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("DefProductCombinationCode", "DefProductCombinationCode", true),
             new STField("DefProductCombinationName", "DefProductCombinationName", true),

        ]
    }    

}

