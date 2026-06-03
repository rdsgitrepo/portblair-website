// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  // contextURL:'https://portblairsmartcity.com/portblair',
  // contextURL:'/portblair',
  contextURL:'https://portblairsmartcity.allvy.com/portblair',
  // pbmc_contextURL:'http://3.108.59.31:8999',
  pbmc_contextURL:'https://portblairsmartcity.allvy.com/nic',
  recaptcha: {
    siteKey: '6LcjEx8qAAAAAPZ7VUfKG5MZDQQHlP0YCXVE9v-s',
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
