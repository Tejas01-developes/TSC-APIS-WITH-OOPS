import { getdetails, insertuserlogic } from '../service/userlogic.js';
import bcrypt from 'bcrypt';
const insertlogic = new insertuserlogic();
export class usercontroller {
    async insertuser(req, resp) {
        const { name, email, password, collage, age, profession, salary, experience, cast } = req.body;
        if (!name || !email || !password || !collage || !age || !profession || !salary || !experience || !cast) {
            resp.status(400).json({ success: false, message: "body not recived" });
            return;
        }
        const userid = crypto.randomUUID();
        const hash = await bcrypt.hash(password, 10);
        try {
            await insertlogic.insertusers({ userid, name, email, password: hash, collage, age, profession, salary, experience, cast });
            resp.status(200).json({ sucess: false, message: "insert succesfully done" });
            return;
        }
        catch (err) {
            resp.status(400).json({ success: false, message: "insertion failed" });
        }
    }
}
const getdetail = new getdetails();
export class getuserdetails {
    async getdetails(req, resp) {
        const { age } = req.body;
        if (!age) {
            resp.status(400).json({ success: false, message: "no body recived" });
            return;
        }
        try {
            const res = await getdetail.userdetail({ age });
            resp.status(200).json({ detail: res });
        }
        catch (err) {
            resp.status(400).json({ success: false, message: "get detail failed" });
            return;
        }
    }
}
//# sourceMappingURL=usercontroller.js.map