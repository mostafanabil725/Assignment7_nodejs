import { PostModel } from "../../DB/Models/post.model.js";
import { UserModel } from "../../DB/Models/user.model.js";
import { CommentModel } from "../../DB/Models/comment.model.js";

export const createPost = async (req,res)=>{
   try {
      const { title ,content , userId} = req.body;
      const post = await PostModel.create({
         title,
         content,
         userId
      })
      return res.status(201).json({message : "Post Created Successfully" , post})
   } catch (error) {
      return res.status(500).json({message : "Error in Database" , error})
   }
   
}
export const deletePost = async (req,res)=>{
   try {
   const { postId } = req.params;
   const { userId } = req.body;

   const post = await PostModel.findByPk(postId);
   if(!post) return res.status(400).json({message : "post not found"});

   const user = await UserModel.findByPk(userId);
   if(!user) return res.status(400).json({message : "user not found"});

   if(userId !== post.userId)return res.status(400).json({message : "Not Authorized"});
   const deletePost = await PostModel.destroy({where : {id : postId}})
   return res.status(200).json({message : "post deleted succcessfully"})
   } catch (error) {
   return res.status(500).json({message : "error deleting post" , error})
   }

}
export const getPostDetails = async (req,res)=>{
   try {
      const posts = await PostModel.findAll({
         attributes : ['id' , 'title'],
         include :[
            {model : UserModel , attributes : ['id' , 'name']},
            {model : CommentModel , attributes :['id' , 'content']}
         ]
      })
      return res.status(200).json({message :'success' , posts})
   } catch (error) {
    return res.status(500).json({message : "error deleting post" , error})
   }
}
export const getPostsWithCommentCount = async (req , res)=>{
   // only not working endpoint
   try {
      const commentCount = await CommentModel.count()
      const posts = await PostModel.findAll({attributes : ['id', 'title'] ,
          include : commentCount
         })
         res.status(200).json({message : "success" , posts})
   } catch (error) {
    return res.status(500).json({message : "error in database" , error})
   }
}