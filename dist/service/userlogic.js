import dotenv from 'dotenv';
import connect from '../dbconnection/connect.js';
dotenv.config();
export class insertuserlogic {
    collectionname;
    constructor() {
        this.collectionname = process.env.USER_COLLECTION;
    }
    async insertusers(data) {
        try {
            const database = connect.getdb();
            const result = await database.collection(this.collectionname).insertOne({ userid: data.userid, name: data.name, email: data.email, password: data.password });
            return "insert succesfully done";
        }
        catch (err) {
            throw new Error("insertion failed");
        }
    }
}
export class getdetails {
    collectionname;
    constructor() {
        this.collectionname = process.env.USER_COLLECTION;
    }
    async userdetail(data) {
        const database = connect.getdb();
        const res = await database.collection(this.collectionname).findOne({ userid: data.userid });
        return res;
    }
}
//# sourceMappingURL=userlogic.js.map