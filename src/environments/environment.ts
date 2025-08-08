// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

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
  production: false,

   // date formats
   dateTimeFormat: 'dd/MM/yyyy HH:mm:ss',
   dateFormat: appConfig.dateFormat,
   dateFormatWithDay: appConfig.dateFormatWithDay,
 
   // number formats
   numberFormat: appConfig.numberFormat,
   numberFormatNoDecimal: "1.0",
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
