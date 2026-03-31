import { Timestamp } from "firebase/firestore";

export type User = {
  id: string;
  name: string;
  email: string;
  createdAt: Timestamp;
};

export type LeadStatus = "new" | "contacted" | "negotiation" | "closed";
export type LeadSource = "telegram" | "instagram" | "manual";

export type Lead = {
  id: string;
  userId: string;
  name: string;
  phone: string;
  source: LeadSource;
  status: LeadStatus;
  createdAt: Timestamp;
};

export type Deal = {
  id: string;
  leadId: string;
  userId: string;
  value: number;
  status: "pending" | "won" | "lost";
  createdAt: Timestamp;
};

export type MessageSender = "user" | "bot";

export type Message = {
  id: string;
  leadId: string;
  userId: string;
  text: string;
  sender: MessageSender;
  createdAt: Timestamp;
};

export type Settings = {
  telegramBotToken: string;
  openaiApiKey: string;
};
