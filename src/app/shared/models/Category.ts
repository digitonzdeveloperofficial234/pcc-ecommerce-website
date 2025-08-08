import {BaseModel} from './BaseModel';
import { STField } from '../utility/STField';
import { CategoryImage } from './CategoryImage';

export class Category extends BaseModel{

   public CategoryId:number;
   public CategoryCode:string;
   public CategoryName:string;
   public CategoryMapName:string;
   public CategoryImageName:string;
   public CategoryParentId:number;
   public CategoryAddBy:number;
   public CategoryAddTime:Date;
   public CategoryEditBy:number;
   public CategoryEditTime:Date;
   public CategoryImages:CategoryImage[];

constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.CategoryId = obj && obj.CategoryId || null;
       this.CategoryCode = obj && obj.CategoryCode || null;
       this.CategoryName = obj && obj.CategoryName || null;
       this.CategoryMapName = obj && obj.CategoryMapName || null;
       this.CategoryImageName = obj && obj.CategoryImageName || null;
       this.CategoryParentId = obj && obj.CategoryParentId || null;
       this.CategoryAddBy = obj && obj.CategoryAddBy || null;
       this.CategoryAddTime = obj && obj.CategoryAddTime && new Date(obj.CategoryAddTime) || null;
       this.CategoryEditBy = obj && obj.CategoryEditBy || null;
       this.CategoryEditTime = obj && obj.CategoryEditTime && new Date(obj.CategoryEditTime) || null;
       this.CategoryImages = obj && obj.CategoryImages  && CategoryImage.bodyToObjectArray(obj.CategoryImages) || [];

}

    getKeyFieldName():string{
        return "CategoryId";
    }


    public static bodyToObjectArray(body){
        var list:Category[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var category = Category.bodyToObject(body[i]);
            list.push(category);
        }
        return list;
    }

    public static bodyToObject(res){
        return new Category(res);
    }
    
    
    public getSTFields():STField[]{
        return [
             new STField("CategoryName", "CategoryName", true),

        ]
    }    

}

