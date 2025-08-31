const { createClient } = require("@supabase/supabase-js");
const bcrypt = require("bcryptjs");

// New Supabase configuration
const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

const supabase = createClient(supabaseUrl, supabaseKey);

async function updateAdminUser() {
  console.log("🔧 Updating admin user...\n");

  // New admin credentials
  const newEmail = "admin@securelanes.com"; // Change this to your desired email
  const newName = "New Admin User"; // Change this to your desired name
  const newPassword = "newpassword123"; // Change this to your desired password

  try {
    // Hash the new password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);

    // Update the existing admin user
    const { data, error } = await supabase
      .from("users")
      .update({
        email: newEmail,
        name: newName,
        password_hash: hashedPassword,
        updated_at: new Date().toISOString(),
      })
      .eq("email", "admin@securelanes.com")
      .select();

    if (error) {
      console.error("❌ Error updating user:", error);

      // If user doesn't exist, create a new one
      console.log("📝 Creating new admin user...");
      const { data: newUser, error: createError } = await supabase
        .from("users")
        .insert({
          email: newEmail,
          name: newName,
          password_hash: hashedPassword,
        })
        .select();

      if (createError) {
        console.error("❌ Error creating user:", createError);
      } else {
        console.log("✅ New admin user created successfully!");
        console.log("📧 Email:", newEmail);
        console.log("👤 Name:", newName);
        console.log("🔑 Password:", newPassword);
      }
    } else {
      console.log("✅ Admin user updated successfully!");
      console.log("📧 Email:", newEmail);
      console.log("👤 Name:", newName);
      console.log("🔑 Password:", newPassword);
    }

    console.log("\n🔐 Login Credentials:");
    console.log("Email:", newEmail);
    console.log("Password:", newPassword);
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

updateAdminUser();
