const { env } = require('process');

export const environment = {
  production: false,
  apiUrl: '',
  applicationinsightsConnectionString: env.APPLICATIONINSIGHTS_CONNECTION_STRING
};
