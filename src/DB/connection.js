import { Sequelize } from "sequelize";



export const sequelize = new Sequelize('Assignment7', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql',
  port : 3306
});

export const connectionDB = async () =>{
try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
}
export const syncTables = async ()=>{
 try {
    await sequelize.sync({force:false , alter:false});
    console.log('tables synced successfully')
 } catch (error) {
    console.log("couldn't sync tables")
 }
}