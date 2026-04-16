import dotenv from 'dotenv';
import { Db, MongoClient } from 'mongodb';

dotenv.config();


class databasee{
    private client:MongoClient;
    private database!:Db;

    constructor(){
        this.client=new MongoClient(process.env.DB_URL as string)
    }


    async connect(){
        try{
            await this.client.connect();
            this.database=this.client.db(process.env.DB as string)
            console.log("database connected")
        }catch(err){
            throw new Error("database connection failed")
        }
    }


    getdb():Db{
    if(!this.database){
        throw new Error("database not inetialized connected database first")
    }
    return this.database
    }
}

export default new databasee()
