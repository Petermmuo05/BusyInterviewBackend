export declare class SessionService {
    private revoked;
    revoke(jti: string): void;
    isRevoked(jti: string): boolean;
}
