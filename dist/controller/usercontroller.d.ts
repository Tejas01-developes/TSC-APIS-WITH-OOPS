import { Request, Response } from "express";
type bodydata = {
    name: string;
    email: string;
    password: string;
    collage: string;
    age: number;
    profession: string;
    salary: number;
    experience: number;
    cast: string;
};
export declare class usercontroller {
    insertuser(req: Request<{}, {}, bodydata>, resp: Response): Promise<void>;
}
type senddatatype = {
    age: number;
};
export declare class getuserdetails {
    getdetails(req: Request<{}, {}, senddatatype>, resp: Response): Promise<void>;
}
export {};
//# sourceMappingURL=usercontroller.d.ts.map