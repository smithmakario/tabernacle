export const config = {
  ...(() => {
    try {
      /**
       * @type {{BASE_URL: string}}
       */
      const {config} = require(`./${process.env.NEXT_PUBLIC_APP_ENV}`);
      
      return config;
    } catch (error) {
      throw "Configuration was not set for this app";
    }
  })(),
};
