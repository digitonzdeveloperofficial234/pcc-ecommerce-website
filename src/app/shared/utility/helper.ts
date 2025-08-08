import moment from 'moment';
import { BaseDataService } from '../../services/base.service';
import { ColumnFilter } from './columnFilter';
import { SelectItem } from 'primeng/api';

export class Helper{

    //static moment = new Moment();


      static timeDifference(a:Date, b:Date) :number{
        var _MS_PER_DAY = 1000 * 60 * 60 * 24;
        // a and b are javascript Date objects
          // Discard the time and time-zone information.
          var utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
          var utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
        
          return Math.floor((utc2 - utc1) / _MS_PER_DAY);
      }


      static getDateForQuery(date:Date, timeFormat=null) :string{
        let year = date.getFullYear().toString();
        let month = (date.getMonth()+1).toString();
        let day = date.getDate().toString();

        if(month.length == 1){
          month = "0" + month;
        } 
        if(day.length == 1){
          day = "0" + day;
        } 

        if(!timeFormat){
          return year+"-"+month+"-"+day;
        }

        let hour = date.getHours().toString();
        let min = date.getMinutes().toString();
        let sec = date.getSeconds().toString();

        if(hour.length == 1){
          hour = "0" + hour;
        } 
        if(min.length == 1){
          min = "0" + min;
        } 
        if(sec.length == 1){
          sec = "0" + sec;
        }

        return year + "-" + month + "-" + day + " " + hour + ":" + min + ":" + sec;
      }


      
      static getEPOCH(date:Date) :number{
        var userTimezoneOffset = date.getTimezoneOffset() * 60000;
        let epoch = date.getTime() - userTimezoneOffset;

        // if (date.getTimezoneOffset() <= 0) {
        //   //Convert timezoneOffset to hours and add to Date value in milliseconds                              
        //   let final = time + (Math.abs(date.getTimezoneOffset() * 60000));
        //   //Convert from milliseconds to date and convert date back to ISO string                              
        //   this._date = new Date(final).toISOString();
        // } else {
        //   let final = time + (-Math.abs(date.getTimezoneOffset() * 60000));
        //   this._date = new Date(final).toISOString();
        // }
        
        
        return epoch;
      }

      // static getEPOCHFromUTC(date:Date) :number{
      //   //var userTimezoneOffset = date.getTimezoneOffset() * 60000;
      //   let epoch = date.getTime(); //+ userTimezoneOffset;
      //   return epoch;
      // }




      static getWeekDaysKeyValue(){
        var list:any[] = [
          {key:0, value:"Sunday"},
          {key:1, value:"Monday"},
          {key:2, value:"Tuesday"},
          {key:3, value:"Wednesday"},
          {key:4, value:"Thursday"},
          {key:5, value:"Friday"},
          {key:6, value:"Saturday"},
        ];
        return list;
        
      }

      
    static getOtherPartyTypeSelectItem(){
        var list:SelectItem[] = [
          {value:2, label:"Customer"},
          {value:4, label:"Employee"},
          {value:6, label:"Supplier"},
          {value:8, label:"Other Party"},
        ];

        return list;
        
      }


      static getDayOfWeekName(dayNumber){
        var weekday = new Array(7);
        weekday[0] =  "Sunday";
        weekday[1] = "Monday";
        weekday[2] = "Tuesday";
        weekday[3] = "Wednesday";
        weekday[4] = "Thursday";
        weekday[5] = "Friday";
        weekday[6] = "Saturday";
        
        return weekday[dayNumber];

      }
      


   
      static AmountInWords (num) {
          var a = ['','one ','two ','three ','four ', 'five ','six ','seven ','eight ','nine ','ten ','eleven ','twelve ','thirteen ','fourteen ','fifteen ','sixteen ','seventeen ','eighteen ','nineteen '];
          var b = ['', '', 'twenty','thirty','forty','fifty', 'sixty','seventy','eighty','ninety'];
  
          if ((num = num.toString()).length > 9) return 'overflow';

          var n = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
          if (!n) return; 
          var str = '';
          str += (n[1] != '0') ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + 'crore ' : '';
          str += (n[2] != '0') ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + 'lakh ' : '';
          str += (n[3] != '0') ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + 'thousand ' : '';
          str += (n[4] != '0') ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + 'hundred ' : '';
          str += (n[5] != '0') ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) + 'only ' : '';
          
          return str;
      }

  static AddTimezone(date){
    //console.log("date.getTimezoneOffset()");
    //console.log(date.getTimezoneOffset());
    //console.log(date);        
    var timeOffsetInMS = date.getTimezoneOffset() * 60000;
    date.setTime(date.getTime() - timeOffsetInMS);
    return date
  }

    
  static RemoveTimezone(date){
    //console.log("date.getTimezoneOffset()");
    //console.log(date.getTimezoneOffset());
    //console.log(date);        
    var timeOffsetInMS = date.getTimezoneOffset() * 60000;
    date.setTime(date.getTime() + timeOffsetInMS);
    return date
  }
 
  static getAge(birthday:Date):number{
    if(!birthday) return null;
    
    var ageDifMs = Date.now() - birthday.getTime();
    var ageDate = new Date(ageDifMs); // miliseconds from epoch
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  }


  static getParamData(paramData, columnFilterList, paramDataCustomList):any{
    if(!paramData){
      paramData = {};
    }
    columnFilterList.forEach(element => {
      if(element.value != null && element.value.toString() != ""){
        //paramData[propertyName] = this.columnFilterData[propertyName];
        
        if(element.operator == "startsWith"){
          paramData[element.fieldName] = {$like: element.value + '%'} ;
        }else if(element.operator == "contains"){
            paramData[element.fieldName] = {$like: '%' + element.value + '%'} ;
        }else if(element.operator == "equals"){
            paramData[element.fieldName] = element.value;
        }else if(element.operator == "range" || element.operator == "range-time"){
          //console.log(element.value);
          // || !element.value[1]
          if(!element.value || !element.value[0]){
            if(paramData[element.fieldName]){
              paramData[element.fieldName] = null;
            }
            return;
          }
          

          //console.log(element.value);
          //element.value && element.value[0] && 
          if(isNaN(element.value[0].getTime())){
            //console.log(element.value);
            element.value[0] = new Date()
            //return;
          }
          //element.value && (!element.value[1] || 
          if(element.value[1] && isNaN(element.value[1].getTime())){
            //console.log(element.value);
            element.value[1] = element.value[0];
            //console.log(element.value);
            //return;
          }

          // if(!element.value[1]){
          //   element.value[1] = element.value[0];
          // }
          
          // if(element.value instanceof Date && isFinite(element.value)){

          // }
          let dateRange = element.value;
          if(dateRange.length < 1 || !dateRange[0]){
            return;
          }
          if(!dateRange[1]){
            let startingDate = new Date(dateRange[0]);
            paramData[element.fieldName] = {
              $gte: Helper.getDateForQuery(startingDate, element.operator == "range-time")
            }
            //console.log(paramData[element.fieldName]);
            return;
          }
          if(dateRange[0] && dateRange[1]){
            let startingDate = new Date(dateRange[0]);
            let endingDate = new Date(dateRange[1]);
            paramData[element.fieldName] = {
              $between: [Helper.getDateForQuery(startingDate, element.operator == "range-time"), Helper.getDateForQuery(endingDate, element.operator == "range-time")]
            }

            // paramData[element.fieldName] = {
            //  // ['$between']: dateRange
            // }
          }

          //console.log(paramData[element.fieldName]);

          // let startDate = element.value.split(",")[0];
          // let endDate = element.value.split(",");
          //   paramData[element.fieldName] = 
          //   {
          //     ['Op.between']: ["2018-07-08T14:06:48.000Z", "2019-10-08T22:33:54.000Z"]
          //   }              
            //element.value;
        }else{
            paramData[element.fieldName] = element.value;
        }
      }

    });

    if(paramDataCustomList){
      paramDataCustomList.forEach(paramDataCustom => {
        //console.log(paramDataCustom);
        paramData[paramDataCustom["fieldName"]] = paramDataCustom["value"];
        //console.log(paramData);
      });
  
    }


    return paramData;
  }



  static setDateFilterText(fieldName, columnFilterData, cols){

    let header = "";


    if(columnFilterData[fieldName] && columnFilterData[fieldName][0]){
      header = moment(columnFilterData[fieldName][0]).format("DD/MM/YY");
    }

    //console.log(header);
    if(columnFilterData[fieldName] && columnFilterData[fieldName][1]){
      header = header + "-" + moment(columnFilterData[fieldName][1]).format("DD/MM/YY");
    }else{
      if(header){
        header = header + " - ∞" 
      }
    }
    //console.log(header);

    


    if(cols){
      let col = cols.find(x => x.field == fieldName);
      if(!col){
        return;
      }
      col.headerSmall = header;
      //col.header = "";
      if(!columnFilterData[fieldName] || !columnFilterData[fieldName][0]){
        //col.header = header;
        col.headerSmall = "";
        return
      }
  
    }
    //console.log(header);

    return header;
  }

 
  

}