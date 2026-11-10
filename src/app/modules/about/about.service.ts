import { About } from "./about.model";

const getAbout = async () => {
  let about = await About.findOne();
  if (!about) about = await About.create({});
  return about;
};

const updateAbout = async (payload: any) => {
  let about = await About.findOne();
  if (!about) {
    about = await About.create(payload);
  } else {
    Object.assign(about, payload);
    await about.save();
  }
  return about;
};

export const AboutService = { getAbout, updateAbout };