import express from 'express';
import bootstrap from './src/app.controller.js';
const app = express();
const PORT = process.env.PORT || 4300;
bootstrap(app,express)









app.listen(PORT , ()=>{
  console.log(`server is running at http://localhost:${PORT}`)
})