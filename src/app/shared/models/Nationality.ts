import {BaseModel} from './BaseModel';

export class Nationality extends BaseModel{
    public NationalityId: number;
    public NationalityName:string;
    public NationalityAddBy : number;
    public NationalityAddTime : Date;
    public NationalityEditBy : number;
    public NationalityEditTime : Date;

    constructor(obj?: any){
        super(obj);
        this.initialize(obj);        
    }
    initialize(obj?:any){
        this.NationalityId = obj && obj.NationalityId || null;
        this.NationalityName = obj && obj.NationalityName || null;
        this.NationalityAddBy = obj && obj.NationalityAddBy || null;
        this.NationalityAddTime = obj && obj.NationalityAddTime || null;
        this.NationalityEditBy = obj && obj.NationalityEditBy || null;
        this.NationalityEditTime = obj && obj.NationalityEditTime || null;        
    }

    getKeyFieldName():string{
        return "NationalityId";
    }

    public static bodyToObjectArray(body)
    {
        var nationalityList:Nationality[] = [];
        for (var i = 0; i < body.length; i++)
        {
            var nationality = Nationality.bodyToObject(body[i]);
            nationalityList.push(nationality);
        }
        return nationalityList;
    }


    public static bodyToObject(res){
        return new Nationality(res);
    }

 
    
    getFieldsForLabel():string[]{
        return ["NationalityId", "NationalityName"];
    }

    isFieldCentrallyManaged(field):Boolean{
        return ["NationalityId", "NationalityName"].includes(field);
    }

}