import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

<<<<<<< HEAD
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

export default supabase;
=======
console.log("SUPABASE_URL:", process.env.SUPABASE_URL);
console.log(
  "SUPABASE_SERVICE_ROLE_KEY:",
  process.env.SUPABASE_SERVICE_ROLE_KEY ? "Loaded" : "Missing"
);

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default supabase;
>>>>>>> 4127b1f (Dashboard navigation fix, admin dashboard updates, builders route fix)
