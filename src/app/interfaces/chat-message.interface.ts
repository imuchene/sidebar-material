import { ChatRole } from "../types/chat-role.type";

export interface ChatMessage {
  role: ChatRole;
  content: string; 
}