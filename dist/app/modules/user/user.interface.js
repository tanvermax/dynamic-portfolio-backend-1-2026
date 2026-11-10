"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsActive = exports.Role = void 0;
// ---------- Enums ----------
var Role;
(function (Role) {
    Role["ADMIN"] = "admin";
    Role["USER"] = "user";
})(Role || (exports.Role = Role = {}));
var IsActive;
(function (IsActive) {
    IsActive["ACTIVE"] = "active";
    IsActive["INACTIVE"] = "inactive";
    IsActive["BLOCKED"] = "blocked";
})(IsActive || (exports.IsActive = IsActive = {}));
