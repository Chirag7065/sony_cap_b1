const cds = require('@sap/cds')

module.exports = class MyService extends cds.ApplicationService { init() {



  this.on ('hello', async (req) => {
  //  console.log('On hello', req.data)
  return "Hey Amigo ! " + req.data.name + " Welcome to capm service ";
  })

  return super.init()
}}
