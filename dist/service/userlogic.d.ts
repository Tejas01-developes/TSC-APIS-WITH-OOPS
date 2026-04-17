type userdata = {
    userid: string;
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
export declare class insertuserlogic {
    private collectionname;
    constructor();
    insertusers(data: userdata): Promise<string>;
}
type finddtl = {
    age: number;
};
export declare class getdetails {
    private collectionname;
    constructor();
    userdetail(data: finddtl): Promise<import("bson").Document[]>;
}
export {};
//# sourceMappingURL=userlogic.d.ts.map