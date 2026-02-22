import { CommentModel } from "../../DB/Models/comment.model.js";
import { UserModel } from "../../DB/Models/user.model.js";
import { PostModel } from './../../DB/Models/post.model.js';

export const createComments = async (req, res) => {
  try {
    const comments = await CommentModel.bulkCreate(req.body);
    return res.status(201).json({message: 'Comments created successfully', comments});
  } catch (error) {
    return res.status(500).json({message: 'Error creating comments',error});
  }
};
export const updateComment = async (req,res) =>{
    try {
        const { commentId } = req.params;
        const { content , userId } = req.body;
        
        const comment = await CommentModel.findByPk(commentId);
        if(!comment){
            return res.status(400).json({message : "comment not found"})
        }
        const user = await UserModel.findByPk(userId);
        if(!user){
            return res.status(400).json({message : "user not found"})
        }
        if(userId !== comment.userId){
            return res.status(400).json({message : "Not Authorized"})
        }
        const updatedComment = await CommentModel.update({content} , {where : {id:commentId}});
        res.status(200).json({message : "comment updated successfully" , updatedComment})
    } catch (error) {
        res.status(500).json({message : "error updating comment" , error})
    }
}
export const findOrCreateComment = async (req,res)=>{
    try {
        const { postId , userId , content} = req.body;
        const user = await UserModel.findByPk(userId);
        if(!user){
            return res.status(400).json({message : "user not found"})
        }
        const post = await PostModel.findByPk(postId);
        if(!post){
            return res.status(400).json({message : "post not found"})
        }
        const [comment , created] = await CommentModel.findOrCreate({
            where : {postId , userId , content} ,
            defaults : {postId , userId , content}
        })
        res.status(200).json({message : created? "Comment Created Successfully" : "Comment Fetched Successfully" , comment})
    } catch (error) {
        res.status(500).json({message : "error in database" , error})
    }
}
export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    const result = await CommentModel.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`
        }
      }
    });
    res.status(200).json({count: result.count,comments});
  } catch (error) { res.status(500).json({message: 'Error searching comments', error});
  }
}
export const getNewestComments = async (req,res) =>{
    try {
        const { postId } = req.params;
        const post = await PostModel.findByPk(postId);
        if(!post){
            return res.status(400).json({message : 'post not found'})
        }
        const recentComments = await CommentModel.findAll({
            where :{postId},
            order : [['createdAt' , 'DESC']],
            limit : 3
        })
        return res.status(200).json({message : "success" , recent_comments :recentComments})
    } catch (error) {
        res.status(500).json({message : "error in database" , error})
    }
}
export const getCommentDetails = async (req,res) =>{
    try {
    const { id } = req.params;
    const detailedComment = await CommentModel.findByPk(id, {
        include : [
            {
                model : UserModel
            },
            {
                model : PostModel
            }
        ]
    })
    if(!detailedComment){
        return res.status(400).json({message : "comment not found"})
    }
    return res.status(200).json({message : "success" , detailedComment})
    } catch (error) {
        res.status(500).json({message : "error in database" , error})  
    }

}