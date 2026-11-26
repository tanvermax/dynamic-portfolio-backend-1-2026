import { Router } from "express";
import { AuthRoutes } from "../modules/auth/auth.routs";
import { HeroRoutes } from "../modules/hero/hero.route";
import { AboutRoutes } from "../modules/about/about.route";
import { SkillRoutes } from "../modules/skill/skill.route";
import { EducationRoutes } from "../modules/education/education.route";
import { ExperienceRoutes } from "../modules/experience/experience.route";
import { ProjectRoutes } from "../modules/project/project.route";
import { BlogRoutes } from "../modules/blog/blog.route";
import { ContactRoutes } from "../modules/contact/contact.route";
import { MessageRoutes } from "../modules/message/message.route";

export const router = Router();

const moduleRoutes = [
  { path: "/auth", route: AuthRoutes },
  { path: "/hero", route: HeroRoutes },
  { path: "/about", route: AboutRoutes },
  { path: "/skills", route: SkillRoutes },
  { path: "/education", route: EducationRoutes },
  { path: "/experience", route: ExperienceRoutes },
  { path: "/projects", route: ProjectRoutes },
  { path: "/blogs", route: BlogRoutes },
  { path: "/contact", route: ContactRoutes },
{ path: "/messages", route: MessageRoutes },

];

moduleRoutes.forEach((route) => {
  {
    router.use(route.path, route.route);
  }
});
