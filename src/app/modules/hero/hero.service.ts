import httpStatus from "http-status";
import { Hero } from "./hero.model";

const getHero = async () => {
  let hero = await Hero.findOne();
  if (!hero) hero = await Hero.create({});
  return hero;
};

const updateHero = async (payload: any) => {
  let hero = await Hero.findOne();
  if (!hero) {
    hero = await Hero.create(payload);
  } else {
    Object.assign(hero, payload);
    await hero.save();
  }
  return hero;
};

// ✅ নতুন — Hero delete (সব field empty করে দেয়)
const deleteHero = async () => {
  const hero = await Hero.findOne();
  if (!hero) {
    throw Object.assign(new Error("Hero not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }

  // সব field empty করে দাও (doc থাকবে, data মুছে যাবে)
  hero.greeting = "";
  hero.name = "";
  hero.title = "";
  hero.description = "";
  hero.cvLink = "";
  hero.github = "";
  hero.linkedin = "";
  hero.image = "";
  await hero.save();

  return hero;
};

export const HeroService = { getHero, updateHero, deleteHero };