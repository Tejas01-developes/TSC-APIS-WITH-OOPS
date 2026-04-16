import express from 'express';
import { getuserdetails, usercontroller } from '../controller/usercontroller.js';
const router = express.Router();
const insertroute = new usercontroller();
router.post("/", async (req, resp) => {
    insertroute.insertuser(req, resp);
});
const getdetails = new getuserdetails();
router.get("/get", (req, resp) => {
    getdetails.getdetails(req, resp);
});
export default router;
//# sourceMappingURL=routes.js.map