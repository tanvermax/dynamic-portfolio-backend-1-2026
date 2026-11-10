import { Contact } from "./contact.model";

const getContact = async () => {
  let contact = await Contact.findOne();
  if (!contact) contact = await Contact.create({});
  return contact;
};

const updateContact = async (payload: any) => {
  let contact = await Contact.findOne();
  if (!contact) {
    contact = await Contact.create(payload);
  } else {
    Object.assign(contact, payload);
    await contact.save();
  }
  return contact;
};

export const ContactService = { getContact, updateContact };