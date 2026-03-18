declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    constructor();
    validate(payload: any): {
        email: any;
        role: any;
        name: any;
        jti: any;
    };
}
export {};
