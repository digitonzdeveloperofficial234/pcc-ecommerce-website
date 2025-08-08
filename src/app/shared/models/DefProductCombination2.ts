import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';

export class DefProductCombination2 extends BaseModel{

   public DefProductCombination2Id:number;
   public DefProductCombination2DepartmentId:number;
   public DefProductCombination2Code:string;
   public DefProductCombination2Name:string;
   public DefProductCombination2SortOrder:number;
   public DefProductCombination2Comments:string;
   public DefProductCombination2AddBy:number;
   public DefProductCombination2AddTime:Date;
   public DefProductCombination2EditBy:number;
   public DefProductCombination2EditTime:Date;

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.DefProductCombination2Id = obj && obj.DefProductCombination2Id || null;
       this.DefProductCombination2DepartmentId = obj && obj.DefProductCombination2DepartmentId || null;
       this.DefProductCombination2Code = obj && obj.DefProductCombination2Code || null;
       this.DefProductCombination2Name = obj && obj.DefProductCombination2Name || null;
       this.DefProductCombination2SortOrder = obj && obj.DefProductCombination2SortOrder || null;
       this.DefProductCombination2Comments = obj && obj.DefProductCombination2Comments || null;
       this.DefProductCombination2AddBy = obj && obj.DefProductCombination2AddBy || null;
       this.DefProductCombination2AddTime = obj && obj.DefProductCombination2AddTime && new Date(obj.DefProductCombination2AddTime) || null;
       this.DefProductCombination2EditBy = obj && obj.DefProductCombination2EditBy || null;
       this.DefProductCombination2EditTime = obj && obj.DefProductCombination2EditTime && new Date(obj.DefProductCombination2EditTime) || null;
}

    getKeyFieldName():string{
        return "DefProductCombination2Id";
    }


    public static bodyToObjectArray(body){
        var list:DefProductCombination2[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var defproductcombination2 = DefProductCombination2.bodyToObject(body[i]);
            list.push(defproductcombination2);
        }
        return list;
    }

    public static bodyToObject(res){
        return new DefProductCombination2(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("DefProductCombination2Code", "DefProductCombination2Code", true),
             new STField("DefProductCombination2Name", "DefProductCombination2Name", true),

        ]
    }    

}

