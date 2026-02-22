import dotenv from 'dotenv';
import { userRouter, postRouter , commentRouter } from './Modules/index.js';
import { connectionDB, syncTables } from './DB/connection.js';
import { UserModel } from './DB/Models/user.model.js';
import { PostModel } from './DB/Models/post.model.js';
import { CommentModel } from './DB/Models/comment.model.js';
import * as associations from './DB/Models/associations.js'



dotenv.config({path:"./src/Config/dev.env"});

const bootstrap = async (app,express) =>{
 app.use(express.json());
 await connectionDB();
 await syncTables();
 app.use('/users' , userRouter);
 app.use('/posts' , postRouter);
 app.use('/comments' , commentRouter);
//  try {
//    const user = await UserModel.create({
//       name : 'mostafa',
//       email : 'mostafa999@gmail.com',
//       password : "mos55588"
//    })
//  } catch (error) {
//    console.log(error.message)
//  }

 app.all('/*dummy' , (req,res,next)=>{
    res.status(404).json({message: "handler not found"})
 })

}
export default bootstrap;