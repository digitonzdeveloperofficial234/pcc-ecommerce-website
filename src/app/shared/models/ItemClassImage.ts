import {BaseModel} from './BaseModel';
import { environment } from 'src/environments/environment';
import { CommonData } from 'src/app/services/CommonData.service';

export class ItemClassImage extends BaseModel{

   public ItemClassImageId:number;
   public ItemClassImageItemClassId:number;
   public ItemClassImageViewId:number;
   public ItemClassImageSafeFileName:string;
   public ItemClassImageFileName:string;
   public ItemClassImageDiskPath:string;
   public ItemClassImageRelativeURL:string;
   public ItemClassImageSize:number;
   public ItemClassImageType:string;
   public ItemClassImageFileType:string;
   public ItemClassImageReference:string;
   public ItemClassImageAddBy:number;
   public ItemClassImageAddTime:Date;
   public URL: string;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);
    }

    initialize(obj){
       this.ItemClassImageId = obj && obj.ItemClassImageId || null;
       this.ItemClassImageItemClassId = obj && obj.ItemClassImageItemClassId || null;
       this.ItemClassImageViewId = obj && obj.ItemClassImageViewId || null;
       this.ItemClassImageSafeFileName = obj && obj.ItemClassImageSafeFileName || null;
       this.ItemClassImageFileName = obj && obj.ItemClassImageFileName || null;
       this.ItemClassImageDiskPath = obj && obj.ItemClassImageDiskPath || null;
       this.ItemClassImageRelativeURL = obj && obj.ItemClassImageRelativeURL || null;
       this.ItemClassImageSize = obj && obj.ItemClassImageSize || null;
       this.ItemClassImageType = obj && obj.ItemClassImageType || null;
       this.ItemClassImageFileType = obj && obj.ItemClassImageFileType || null;
       this.ItemClassImageReference = obj && obj.ItemClassImageReference || null;
       this.ItemClassImageAddBy = obj && obj.ItemClassImageAddBy || null;
       this.ItemClassImageAddTime = obj && obj.ItemClassImageAddTime && new Date(obj.ItemClassImageAddTime) || null;

       this.URL = environment.serverAPIURL+this.ItemClassImageRelativeURL+this.ItemClassImageSafeFileName+"?token="+CommonData.getCurrentToken();

    }

    getKeyFieldName():string{
        return "ItemClassImageId";
    }


    public static bodyToObjectArray(body){
        var list:ItemClassImage[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var itemClassimage = ItemClassImage.bodyToObject(body[i]);
            list.push(itemClassimage);
        }
        return list;
    }

    public static bodyToObject(res){
        return new ItemClassImage(res);
    }
    
    

}

