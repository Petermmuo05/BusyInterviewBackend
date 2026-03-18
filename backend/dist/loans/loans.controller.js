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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoansController = void 0;
const common_1 = require("@nestjs/common");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const loans_service_1 = require("./loans.service");
let LoansController = class LoansController {
    loansService;
    constructor(loansService) {
        this.loansService = loansService;
    }
    async getLoans(status, req) {
        const user = req.user;
        const loans = await this.loansService.getAll(status);
        if (user?.role === 'admin' || user?.role === 'superadmin') {
            return { loans };
        }
        const sanitized = loans.map(({ totalLoan, ...rest }) => rest);
        return { loans: sanitized };
    }
    async getExpired() {
        const loans = await this.loansService.getExpired();
        return { loans };
    }
    async getByUser(userEmail) {
        const loans = await this.loansService.getByUserEmail(userEmail);
        return { loans };
    }
    async deleteLoan(loanId) {
        const removed = await this.loansService.deleteLoan(loanId);
        return { deleted: removed };
    }
};
exports.LoansController = LoansController;
__decorate([
    (0, common_1.Get)('loans'),
    __param(0, (0, common_1.Query)('status')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], LoansController.prototype, "getLoans", null);
__decorate([
    (0, common_1.Get)('loans/expired'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LoansController.prototype, "getExpired", null);
__decorate([
    (0, common_1.Get)('loans/:userEmail/get'),
    __param(0, (0, common_1.Param)('userEmail')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LoansController.prototype, "getByUser", null);
__decorate([
    (0, roles_decorator_1.Roles)('superadmin'),
    (0, common_1.Delete)('loan/:loanId/delete'),
    __param(0, (0, common_1.Param)('loanId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LoansController.prototype, "deleteLoan", null);
exports.LoansController = LoansController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [loans_service_1.LoansService])
], LoansController);
//# sourceMappingURL=loans.controller.js.map