type userdata = {
    userid: string;
    name: string;
    email: string;
    password: string;
};
export declare class insertuserlogic {
    private collectionname;
    constructor();
    insertusers(data: userdata): Promise<string>;
}
type detailtype = {
    password: string;
    name: string;
    email: string;
};
type finddtl = {
    userid: string;
};
export declare class getdetails {
    private collectionname;
    constructor();
    userdetail(data: finddtl): Promise<detailtype | null>;
}
export {};
//# sourceMappingURL=userlogic.d.ts.map