import { Db } from 'mongodb';
declare class databasee {
    private client;
    private database;
    constructor();
    connect(): Promise<void>;
    getdb(): Db;
}
declare const _default: databasee;
export default _default;
//# sourceMappingURL=connect.d.ts.map