import { Request, Response } from "express"
import {getdetails, insertuserlogic} from '../service/userlogic.js'
import bcrypt from 'bcrypt';

type bodydata={
    name:string
    email:string
    password:string
    collage:string
    age:number
    profession:string
    salary:number
    experience:number
    cast:string
}
const insertlogic=new insertuserlogic()

export class usercontroller{
    async insertuser(req:Request<{},{},bodydata>,resp:Response):Promise<void>{

        const{name,email,password,collage,age,profession,salary,experience,cast}=req.body;
        if(!name || !email || !password || !collage || !age || !profession || !salary || !experience || !cast){
            resp.status(400).json({success:false,message:"body not recived"})
            return
        }
        const userid=crypto.randomUUID()
        const hash=await bcrypt.hash(password,10)
        try{
        await insertlogic.insertusers({userid,name,email,password:hash,collage,age,profession,salary,experience,cast})
        
        resp.status(200).json({sucess:false,message:"insert succesfully done"})
        return
    }catch(err){
        resp.status(400).json({success:false,message:"insertion failed"})
    }
}
}



// type senddatatype={
//     userid:string
// }

// const getdetail=new getdetails()
// export class getuserdetails{
//       async getdetails(req:Request<{},{},senddatatype>,resp:Response):Promise<void>{
//         const {userid}=req.body
//         if(!userid){
//              resp.status(400).json({success:false,message:"no body recived"})
//              return
//         }
//         try{
//         const res=await getdetail.userdetail({userid})
//         resp.status(200).json({detail:res})
        
//     }catch(err){
//         resp.status(400).json({success:false,message:"get detail failed"})
//         return
//     }
// }
// }


//                                                           1.$match
// type senddatatype={
//     age:number
// }

// const getdetail=new getdetails()
// export class getuserdetails{
//       async getdetails(req:Request<{},{},senddatatype>,resp:Response):Promise<void>{
//         const {age}=req.body
//         if(!age){
//              resp.status(400).json({success:false,message:"no body recived"})
//              return
//         }
//         try{
//         const res=await getdetail.userdetail({age})
//         resp.status(200).json({detail:res})
        
//     }catch(err){
//         resp.status(400).json({success:false,message:"get detail failed"})
//         return
//     }
// }
// }



                                               
type senddatatype={
    age:number
}

const getdetail=new getdetails()
export class getuserdetails{
      async getdetails(req:Request<{},{},senddatatype>,resp:Response):Promise<void>{
        const {age}=req.body
        if(!age){
             resp.status(400).json({success:false,message:"no body recived"})
             return
        }
        try{
        const res=await getdetail.userdetail({age})
        resp.status(200).json({detail:res})
        
    }catch(err){
        resp.status(400).json({success:false,message:"get detail failed"})
        return
    }
}
}
