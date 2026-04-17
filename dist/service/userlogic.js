import dotenv from 'dotenv';
import connect from '../dbconnection/connect.js';
dotenv.config();
export class insertuserlogic {
    collectionname;
    constructor() {
        this.collectionname = process.env.USER2_COLLECTION;
    }
    async insertusers(data) {
        try {
            const database = connect.getdb();
            const result = await database.collection(this.collectionname).insertOne({ userid: data.userid, name: data.name, email: data.email, password: data.password, collage: data.collage, age: data.age, profession: data.profession, salary: data.salary, experience: data.experience, cast: data.cast });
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
        this.collectionname = process.env.USER2_COLLECTION;
    }
    async userdetail(data) {
        const database = connect.getdb();
        const res = await database.collection(this.collectionname).aggregate([
            { $match: { age: { $lt: data.age } } },
            { $sort: { age: 1 } },
            { $lookup: {
                    from: "users2",
                    localfield: "age",
                    forginefield: "cast",
                    as: "lookupppp"
                } }
        ])
            .toArray();
        return res;
    }
}
//# sourceMappingURL=userlogic.js.map