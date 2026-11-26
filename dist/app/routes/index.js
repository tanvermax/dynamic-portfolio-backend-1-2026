"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const auth_routs_1 = require("../modules/auth/auth.routs");
const hero_route_1 = require("../modules/hero/hero.route");
const about_route_1 = require("../modules/about/about.route");
const skill_route_1 = require("../modules/skill/skill.route");
const education_route_1 = require("../modules/education/education.route");
const experience_route_1 = require("../modules/experience/experience.route");
const project_route_1 = require("../modules/project/project.route");
const blog_route_1 = require("../modules/blog/blog.route");
const contact_route_1 = require("../modules/contact/contact.route");
const message_route_1 = require("../modules/message/message.route");
exports.router = (0, express_1.Router)();
const moduleRoutes = [
    { path: "/auth", route: auth_routs_1.AuthRoutes },
    { path: "/hero", route: hero_route_1.HeroRoutes },
    { path: "/about", route: about_route_1.AboutRoutes },
    { path: "/skills", route: skill_route_1.SkillRoutes },
    { path: "/education", route: education_route_1.EducationRoutes },
    { path: "/experience", route: experience_route_1.ExperienceRoutes },
    { path: "/projects", route: project_route_1.ProjectRoutes },
    { path: "/blogs", route: blog_route_1.BlogRoutes },
    { path: "/contact", route: contact_route_1.ContactRoutes },
    { path: "/messages", route: message_route_1.MessageRoutes },
];
moduleRoutes.forEach((route) => {
    {
        exports.router.use(route.path, route.route);
    }
});
