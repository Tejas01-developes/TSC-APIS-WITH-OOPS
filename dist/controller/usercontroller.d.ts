import { Request, Response } from "express";
type bodydata = {
    name: string;
    email: string;
    password: string;
};
export declare class usercontroller {
    insertuser(req: Request<{}, {}, bodydata>, resp: Response): Promise<void>;
}
type senddatatype = {
    userid: string;
};
export declare class getuserdetails {
    getdetails(req: Request<{}, {}, senddatatype>, resp: Response): Promise<void>;
}
export {};
//# sourceMappingURL=usercontroller.d.ts.map