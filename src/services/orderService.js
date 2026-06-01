import supabase from "./supabase";

export const createOrder = async (
  userEmail,
  total
) => {

  const { data, error } =
    await supabase
      .from("orders")
      .insert([
        {
          user_email: userEmail,
          total_amount: total,
        },
      ]);

  if (error) {
    console.log(error);
  }

  return data;
};