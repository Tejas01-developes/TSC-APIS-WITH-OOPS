import dotenv from 'dotenv';
import connect from '../dbconnection/connect.js';
dotenv.config();


type userdata={
    userid:string
    name:string,
    email:string,
    password:string
}

export class insertuserlogic{
    private collectionname:string

    constructor(){
        this.collectionname=process.env.USER_COLLECTION as string
    }

    async insertusers(data:userdata):Promise<string>{
    
        try{
            const database=connect.getdb();

            const result=await database.collection(this.collectionname).insertOne({userid:data.userid,name:data.name,email:data.email,password:data.password})
            return "insert succesfully done"
        }catch(err){
            throw new Error("insertion failed")
        }
    }
}


type detailtype={
    password:string,
    name:string,
    email:string
}

type finddtl={
userid:string
}


export class getdetails{
private collectionname:string

constructor(){
    this.collectionname=process.env.USER_COLLECTION as string
}

async userdetail(data:finddtl):Promise<detailtype | null>{
const database=connect.getdb();
const res=await database.collection<detailtype>(this.collectionname).findOne({userid:data.userid})
return res
}
}
