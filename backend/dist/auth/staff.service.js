"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StaffService = void 0;
const common_1 = require("@nestjs/common");
const promises_1 = require("fs/promises");
const path_1 = __importDefault(require("path"));
let StaffService = class StaffService {
    cache = null;
    dataPath = path_1.default.join(process.cwd(), 'data', 'staff.json');
    async getStaff() {
        if (this.cache) {
            return this.cache;
        }
        const raw = await (0, promises_1.readFile)(this.dataPath, 'utf-8');
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed)
            ? parsed
            : Array.isArray(parsed?.staff)
                ? parsed.staff
                : Array.isArray(parsed?.data)
                    ? parsed.data
                    : [];
        this.cache = list
            .map((entry) => {
            const email = (entry.email || entry.userEmail || '').toString().toLowerCase();
            const password = (entry.password || entry.pass || '').toString();
            const role = (entry.role || entry.userRole || 'staff').toString().toLowerCase();
            return {
                email,
                password,
                role: role,
                name: entry.name || entry.fullName || undefined,
            };
        })
            .filter((entry) => entry.email && entry.password);
        return this.cache ?? [];
    }
    async findByEmail(email) {
        const staff = await this.getStaff();
        return staff.find((entry) => entry.email === email.toLowerCase());
    }
};
exports.StaffService = StaffService;
exports.StaffService = StaffService = __decorate([
    (0, common_1.Injectable)()
], StaffService);
//# sourceMappingURL=staff.service.js.map