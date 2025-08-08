import { appConfig } from 'src/app/shared/utility/config';

export const environment = {
  // serverAPIURL: 'https://erpsystems.app:8091',
  // serverAPIURL : "http://115.186.175.114:8091",
  // serverURL: 'http://localhost:4200',
  serverAPIURL: appConfig.serverAPIURL,
  serverURL: appConfig.serverURL,
  ver: appConfig.ver,
  startDateString: appConfig.startDateString,
  endDateString: appConfig.endDateString,
  production: true,

   // date formats
   dateTimeFormat: 'dd/MM/yyyy HH:mm:ss',
   dateFormat: appConfig.dateFormat,
   dateFormatWithDay: appConfig.dateFormatWithDay,
 
   // number formats
   numberFormat: appConfig.numberFormat,
   numberFormatNoDecimal: "1.0",
};
