"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const crypto_1 = __importDefault(require("crypto"));
const staff_service_1 = require("./staff.service");
let AuthService = class AuthService {
    staffService;
    jwtService;
    constructor(staffService, jwtService) {
        this.staffService = staffService;
        this.jwtService = jwtService;
    }
    async validateUser(email, password) {
        const user = await this.staffService.findByEmail(email);
        if (!user || user.password !== password) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return user;
    }
    async login(email, password) {
        const user = await this.validateUser(email, password);
        const payload = {
            sub: user.email,
            email: user.email,
            role: user.role,
            name: user.name || undefined,
            jti: crypto_1.default.randomUUID(),
        };
        return {
            accessToken: await this.jwtService.signAsync(payload),
            user: {
                email: user.email,
                role: user.role,
                name: user.name || undefined,
            },
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [staff_service_1.StaffService, jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map