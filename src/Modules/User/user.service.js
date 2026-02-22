import { UserModel } from './../../DB/Models/user.model.js';

export const createUser = async (req,res)=>{
    try {
        const {name , email, password , rePassword, role} = req.body;
        if(password !== rePassword){
           return res.status(400).json({message : "Passwords Missmatch !"})
        }
        const isEmailExist = await UserModel.findOne({ where: { email } });
        if (isEmailExist) {
        return res.status(409).json({ message: "Email already exists" });
    }
        const user = UserModel.build({
            name ,
            email,
            password ,
            role
        })
        await user.save();
        return res.status(201).json({message : "User Added Successfully" , user})
    } catch (error) {
        return res.status(500).json({message : "Error Creating User" , error})
        
    }
}
export const upsertUser = async (req,res)=>{
    try {
        const { id } = req.params;
        const {name , email, password , rePassword, role} = req.body;
        if(password !== rePassword){
           return res.status(400).json({message : "Passwords Missmatch !"})
        }
 
        const user = await UserModel.upsert({
            id,
            name ,
            email,
            password ,
            role
        },{
            validate : false
        })
        
        const checkUser = await UserModel.findByPk(id)
        if(checkUser){
             return res.status(201).json({message : "User Updated Successfully" , user})
        }
        return res.status(201).json({message : "User Added Successfully" , user})
    } catch (error) {
        return res.status(500).json({message : "Error Creating User" , error})
        
    }
}
export const getUserByEmail = async (req,res)=>{
 try {
    const { email } = req.query;
    const user = await UserModel.findOne({where : {email}})
    if(!user){
    return res.status(400).json({message : "User not found"})
 }
   return res.status(200).json({message : "Success" , user})
 
    } catch (error) {
        return res.status(500).json({message : "Error Fetching Data" , error})
    }
}
export const getUserById = async (req,res)=>{
 try {
    const { id } = req.params;
    const user = await UserModel.findByPk(id , {
        attributes : {exclude : ['role']}
    });
 if(!user){
    return res.status(400).json({message : "User not found"})
 }
   return res.status(200).json({message : "Success" , user})
    } catch (error) {
        return res.status(500).json({message : "Error Fetching Data" , error})
    }

}

