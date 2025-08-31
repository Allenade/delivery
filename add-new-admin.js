const { createClient } = require("@supabase/supabase-js");
const bcrypt = require("bcryptjs");

// New Supabase configuration
const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

const supabase = createClient(supabaseUrl, supabaseKey);

async function addNewAdmin() {
  console.log("👤 Adding new admin user...\n");

  // New admin credentials
  const newEmail = "admin@gmail.com";
  const newName = "Admin User";
  const newPassword = "admin123";

  try {
    // Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    // First, delete the old admin user
    console.log("🗑️ Deleting old admin user...");
    const { error: deleteError } = await supabase
      .from("users")
      .delete()
      .eq("email", "admin@securelanes.com");

    if (deleteError) {
      console.log("⚠️ Old user not found or already deleted");
    } else {
      console.log("✅ Old admin user deleted");
    }

    // Create new admin user
    console.log("📝 Creating new admin user...");
    const { data, error } = await supabase
      .from("users")
      .insert({
        email: newEmail,
        name: newName,
        password_hash: hashedPassword,
      })
      .select();

    if (error) {
      console.error("❌ Error creating user:", error);
    } else {
      console.log("✅ New admin user created successfully!");
      console.log("📧 Email:", newEmail);
      console.log("👤 Name:", newName);
      console.log("🔑 Password:", newPassword);

      console.log("\n🔐 Login Credentials:");
      console.log("Email:", newEmail);
      console.log("Password:", newPassword);

      console.log(
        "\n🚀 You can now login to your admin panel with these credentials!"
      );
    }
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

addNewAdmin();
