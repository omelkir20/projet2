import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";
import type { Message } from "@shared/schema";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useChatHistory() {
  return useQuery({
    queryKey: [api.chat.history.path],
    queryFn: async () => {
      const res = await fetch(api.chat.history.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch chat history");
      const data = await res.json();
      return parseWithLogging(api.chat.history.responses[200], data, "chat.history");
    },
  });
}

export function useSendChatMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (message: string) => {
      const payload = api.chat.send.input?.parse({ message });
      const res = await fetch(api.chat.send.path, {
        method: api.chat.send.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      
      if (!res.ok) {
        throw new Error("Failed to send message");
      }
      
      const data = await res.json();
      return parseWithLogging(api.chat.send.responses[200], data, "chat.send");
    },
    onMutate: async (newMessageText) => {
      await queryClient.cancelQueries({ queryKey: [api.chat.history.path] });
      const previous = queryClient.getQueryData<Message[]>([api.chat.history.path]);
      
      // Optimistic update
      const optimisticMsg: Message = { 
        id: Date.now(), 
        role: "user", 
        content: newMessageText 
      };
      
      queryClient.setQueryData<Message[]>([api.chat.history.path], (old) => {
        return [...(old || []), optimisticMsg];
      });
      
      return { previous };
    },
    onError: (_err, _newMsg, context) => {
      if (context?.previous) {
        queryClient.setQueryData([api.chat.history.path], context.previous);
      }
    },
    onSuccess: (serverMessage) => {
      // Append the assistant's response to the chat
      queryClient.setQueryData<Message[]>([api.chat.history.path], (old) => {
        // Find the optimistic message and replace/keep it, then add server msg
        // In a simple app we just append it
        return [...(old || []), serverMessage];
      });
    }
  });
}

export function useClearChat() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const res = await fetch(api.chat.clear.path, {
        method: api.chat.clear.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to clear chat");
    },
    onSuccess: () => {
      queryClient.setQueryData([api.chat.history.path], []);
    }
  });
}
