import { STField } from '../utility/STField';

export class BaseModel {
    constructor(obj?: any) {  }
    public static bodyToObjectArray(body): BaseModel[] {
        const mBaseModel: BaseModel[] = [];
        return mBaseModel;
    }



    public static getGroupBy(array: any[], groupbyFieldName: string) {
        const groups = new Set(array.map(item => item[groupbyFieldName]));
        const result = [];

        groups.forEach(g => {
            // console.log(g);
            // console.log(array.filter(i => i[groupbyFieldName] == g));
            const a = {
                name: g,
                values: array.filter(i => i[groupbyFieldName] === g)
            };
            // console.log(a);

            result.push(a);

        });

        return result;

    }

    creeateInstance(obj?: any) {  }

    initialize(obj?: any) {  }

    getModelId(): number {
        if (this.getKeyFieldName()) {
            return this[this.getKeyFieldName()];
        } else {
            null;
        }
    }
    getKeyFieldName(): string {
        return null;
    }
    getKeyFieldValue(): any {
        return this[this.getKeyFieldName()];
    }
    getItems(): any {

    }
    public  getSTFields(): STField[] {
        return [];
    }
    public isFieldRequired(fieldName): boolean {
        const requriedField = this.getSTFields().find(field => field.Name === fieldName);
        if (requriedField && requriedField.IsRequired) {
            return true;
        }
        return false;
    }

    public getFieldLabel(fieldName): string {
        const sTField = this.getSTFields().find(field => field.Name === fieldName);
        if (sTField) {
            return sTField.Label;
        }
        return fieldName;
    }




}
