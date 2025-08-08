import {BaseModel} from './BaseModel';
import { Item } from '../models';

export class ItemImage extends BaseModel{

    public ItemImageId: number;
    public ItemImageItemId: number;
    public ItemImageViewId: number;
    public ItemImageSafeFileName:string;
    public ItemImageFileName:string;
    public ItemImagePath:string;
    public ItemImageSize:number;
    public ItemImageType:string;
    public ItemImageAddBy : number;
    public ItemImageAddTime : Date;

    public Item : Item;
    

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){

            
        this.ItemImageItemId = obj && obj.ItemImageItemId || null;
        this.ItemImageViewId = obj && obj.ItemImageViewId || null;
        this.ItemImageSafeFileName = obj && obj.ItemImageSafeFileName || null;
        this.ItemImageFileName = obj && obj.ItemImageFileName || null;
        this.ItemImagePath = obj && obj.ItemImagePath || null;
        this.ItemImageSize = obj && obj.ItemImageSize || null;
        this.ItemImageType = obj && obj.ItemImageType || null;
        this.ItemImageId = obj && obj.ItemImageId || null;
        this.ItemImageAddBy = obj && obj.ItemImageAddBy || null;
        this.ItemImageAddTime = obj && obj.ItemImageEditBy || null;

        this.Item = obj && obj.Item && Item.bodyToObject(obj.Item) || null;

    }

    public getEncodedSafeFileName(){
        return encodeURIComponent(this.ItemImageSafeFileName);
    }
    

    getKeyFieldName():string{
        return "ItemImageId";
    }

    public static bodyToObjectArray(body){
        var itemImageList:ItemImage[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var itemImage = ItemImage.bodyToObject(body[i]);
            itemImageList.push(itemImage);
        }
        return itemImageList;
    }

    public static bodyToObject(res){
        return new ItemImage(res);
    }

}