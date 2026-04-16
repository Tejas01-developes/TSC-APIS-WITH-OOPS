import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';
dotenv.config();
class databasee {
    client;
    database;
    constructor() {
        this.client = new MongoClient(process.env.DB_URL);
    }
    async connect() {
        try {
            await this.client.connect();
            this.database = this.client.db(process.env.DB);
            console.log("database connected");
        }
        catch (err) {
            throw new Error("database connection failed");
        }
    }
    getdb() {
        if (!this.database) {
            throw new Error("database not inetialized connected database first");
        }
        return this.database;
    }
}
export default new databasee();
//# sourceMappingURL=connect.js.map