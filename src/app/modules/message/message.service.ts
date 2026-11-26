import { Message } from "./message.model";

const createMessage = async (payload: any) => {
  return await Message.create(payload);
};

const markAsRead = async (id: string) => {
  return await Message.findByIdAndUpdate(id, { isRead: true }, { new: true });
};

const deleteMessage = async (id: string) => {
  return await Message.findByIdAndDelete(id);
};

const getAllMessages = async () => {
  return await Message.find().sort({ createdAt: -1 }); // নতুন মেসেজ আগে দেখাবে
};

// export-এ যোগ করো:
export const MessageService = { createMessage, getAllMessages, markAsRead, deleteMessage };

