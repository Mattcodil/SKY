"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const safety_route_1 = __importDefault(require("./modules/safety/safety.route"));
const admin_route_1 = __importDefault(require("./modules/stories/admin.route"));
const session_routes_1 = __importDefault(require("./modules/sessions/session.routes"));
const mood_routes_1 = __importDefault(require("./modules/sessions/mood.routes"));
const stories_routes_1 = __importDefault(require("./modules/stories/routes/stories.routes"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: true,
}));
app.use(express_1.default.json());
app.use("/api/admin", admin_route_1.default);
app.use("/api/session", session_routes_1.default);
app.use("/api/check-in", mood_routes_1.default);
app.use("/api/stories", stories_routes_1.default);
app.use("/api/safety", safety_route_1.default);
exports.default = app;
