import dotenv from 'dotenv';
import connect from '../dbconnection/connect.js';

dotenv.config();


type userdata={
    userid:string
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

export class insertuserlogic{
    private collectionname:string

    constructor(){
        this.collectionname=process.env.USER2_COLLECTION as string
    }

    async insertusers(data:userdata):Promise<string>{
    
        try{
            const database=connect.getdb();

            const result=await database.collection(this.collectionname).insertOne({userid:data.userid,name:data.name,email:data.email,password:data.password,collage:data.collage,age:data.age,profession:data.profession,salary:data.salary,experience:data.experience,cast:data.cast})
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

// type finddtl={
// userid:string
// }


// export class getdetails{
// private collectionname:string

// constructor(){
//     this.collectionname=process.env.USER2_COLLECTION as string
// }

// async userdetail(data:finddtl):Promise<detailtype | null>{
// const database=connect.getdb();
// const res=await database.collection<detailtype>(this.collectionname).findOne({userid:data.userid})
// return res
// }
// }





//                                                           1.$match
// type finddtl={
//     age:number
//     }

// export class getdetails{
//     private collectionname:string
    
//     constructor(){
//         this.collectionname=process.env.USER2_COLLECTION as string
//     }
    
//     async userdetail(data:finddtl){
//     const database=connect.getdb();
//     const res=await database.collection<detailtype>(this.collectionname).aggregate([{$match:{age:{$eq:data.age}}}]).toArray();
//     return res
//     }
//     }
    


//                                                           2.$project
// type finddtl={
//     age:number
//     }

// export class getdetails{
//     private collectionname:string
    
//     constructor(){
//         this.collectionname=process.env.USER2_COLLECTION as string
//     }
    
//     async userdetail(data:finddtl){
//     const database=connect.getdb();
//     const res=await database.collection<detailtype>(this.collectionname).aggregate([{$match:{age:{$lt:data.age}}},{$project:{cast:1,_id:0}}]).toArray();
//     return res
//     }
//     }
    


//                                                  3.$group
// type finddtl={
//     age:number
//     }

// export class getdetails{
//     private collectionname:string
    
//     constructor(){
//         this.collectionname=process.env.USER2_COLLECTION as string
//     }
    
//     async userdetail(data:finddtl){
//     const database=connect.getdb();
//     const res=await database.collection<detailtype>(this.collectionname).aggregate([
//         {$match:{age:{$lt:data.age}}},
//         {$group:{_id:"$age",howmany:{$sum:1}}},
//         {$project:{ummer:"$_id",_id:0,howmany:1}}])
//         .toArray();
//     return res
//     }
//     }
    

//                                                  4.$sort
// type finddtl={
//     age:number
//     }

// export class getdetails{
//     private collectionname:string
    
//     constructor(){
//         this.collectionname=process.env.USER2_COLLECTION as string
//     }
    
//     async userdetail(data:finddtl){
//     const database=connect.getdb();
//     const res=await database.collection<detailtype>(this.collectionname).aggregate([
//         {$match:{age:{$lt:data.age}}},
//         {$sort:{age:1}},
//     ])
//         .toArray();
//     return res
//     }
//     }




//                                                       5.$limit
// type finddtl={
//     age:number
//     }

// export class getdetails{
//     private collectionname:string
    
//     constructor(){
//         this.collectionname=process.env.USER2_COLLECTION as string
//     }
    
//     async userdetail(data:finddtl){
//     const database=connect.getdb();
//     const res=await database.collection<detailtype>(this.collectionname).aggregate([
//         {$match:{age:{$lt:data.age}}},
//         {$sort:{age:1}},
//         {$limit:2}
//     ])
//         .toArray();
//     return res
//     }
//     }


//                                                  6.$skip
// type finddtl={
//     age:number
//     }

// export class getdetails{
//     private collectionname:string
    
//     constructor(){
//         this.collectionname=process.env.USER2_COLLECTION as string
//     }
    
//     async userdetail(data:finddtl){
//     const database=connect.getdb();
//     const res=await database.collection<detailtype>(this.collectionname).aggregate([
//         {$match:{age:{$lt:data.age}}},
//         {$sort:{age:1}},
//         {$skip:2},
//         {$limit:2}
//     ])
//         .toArray();
//     return res
//     }
//     }




type finddtl={
    age:number
    }

export class getdetails{
    private collectionname:string
    
    constructor(){
        this.collectionname=process.env.USER2_COLLECTION as string
    }
    
    async userdetail(data:finddtl){
    const database=connect.getdb();
    const res=await database.collection<detailtype>(this.collectionname).aggregate([
        {$match:{age:{$lt:data.age}}},
        {$sort:{age:1}},
        {$lookup:{
            from:"users2",
            localfield:"age",
            forginefield:"cast",
            as:"lookupppp"

        }}
    ])
        .toArray();
    return res
    }
    }