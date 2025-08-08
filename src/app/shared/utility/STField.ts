export class STField{

   public Name:string;
   public Label:string;
   public IsRequired:boolean;

   constructor(name, label, isRequired){
        this.Name = name;
        this.Label = label;
        this.IsRequired = isRequired;
    }

}

