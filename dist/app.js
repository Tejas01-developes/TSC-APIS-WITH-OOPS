import express from 'express';
import databasee from './dbconnection/connect.js';
import router from './routes/routes.js';
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
databasee.connect();
app.use("/apis", router);
app.listen(3000, () => {
    console.log("server started on the port 3000");
});
//# sourceMappingURL=app.js.map