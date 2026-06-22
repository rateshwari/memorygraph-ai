import { supabase } from "./supabase";

export async function saveMemory(memory: any, userId: string) {
  const { data, error } = await supabase
    .from("memories")
    .insert({
      user_id: userId,
      year: memory.year,
      title: memory.title,
      subtitle: memory.subtitle,
      type: memory.type,
    });

  if (error) {
    console.error(error);
  }

  return data;
}

export async function getMemories(userId: string) {
  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .eq("user_id", userId);

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}