import supabase from "./supabase";

export const getBuilders = async () => {
  const { data, error } = await supabase
    .from("builders")
    .select("*")
    .eq("city", "Kolkata");

  if (error) {
    console.log(error);
    return [];
  }

  return data;
};