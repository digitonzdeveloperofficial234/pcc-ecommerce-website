import {BaseModel} from './BaseModel';
import { Category } from '../models';

export class CategoryImage extends BaseModel{

    public CategoryImageId: number;
    public CategoryImageCategoryId: number;
    public CategoryImageViewId: number;
    public CategoryImageSafeFileName:string;
    public CategoryImageFileName:string;
    public CategoryImagePath:string;
    public CategoryImageSize:number;
    public CategoryImageType:string;
    public CategoryImageAddBy : number;
    public CategoryImageAddTime : Date;

    public Category : Category;
    

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){

            
        this.CategoryImageCategoryId = obj && obj.CategoryImageCategoryId || null;
        this.CategoryImageViewId = obj && obj.CategoryImageViewId || null;
        this.CategoryImageSafeFileName = obj && obj.CategoryImageSafeFileName || null;
        this.CategoryImageFileName = obj && obj.CategoryImageFileName || null;
        this.CategoryImagePath = obj && obj.CategoryImagePath || null;
        this.CategoryImageSize = obj && obj.CategoryImageSize || null;
        this.CategoryImageType = obj && obj.CategoryImageType || null;
        this.CategoryImageId = obj && obj.CategoryImageId || null;
        this.CategoryImageAddBy = obj && obj.CategoryImageAddBy || null;
        this.CategoryImageAddTime = obj && obj.CategoryImageEditBy || null;

        this.Category = obj && obj.Category && Category.bodyToObject(obj.Category) || null;

    }

    public getEncodedSafeFileName(){
        return encodeURIComponent(this.CategoryImageSafeFileName);
    }
    

    getKeyFieldName():string{
        return "CategoryImageId";
    }

    public static bodyToObjectArray(body){
        var categoryImageList:CategoryImage[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var categoryImage = CategoryImage.bodyToObject(body[i]);
            categoryImageList.push(categoryImage);
        }
        return categoryImageList;
    }

    public static bodyToObject(res){
        return new CategoryImage(res);
    }

}