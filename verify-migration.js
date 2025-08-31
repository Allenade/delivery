const { createClient } = require("@supabase/supabase-js");

// New Supabase configuration
const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

const supabase = createClient(supabaseUrl, supabaseKey);

async function verifyMigration() {
  console.log("🔍 Verifying migration success...\n");

  const tables = [
    "whatsapp_numbers",
    "pages",
    "page_content",
    "contact_messages",
    "shipments",
    "tracking_events",
    "faqs",
    "settings",
    "users",
    "dashboard_stats",
  ];

  let totalRecords = 0;

  for (const tableName of tables) {
    try {
      const { data, error } = await supabase.from(tableName).select("*");

      if (error) {
        console.log(`❌ ${tableName}: ${error.message}`);
      } else {
        const count = data?.length || 0;
        totalRecords += count;
        console.log(`✅ ${tableName}: ${count} records`);

        // Show sample data for key tables
        if (
          count > 0 &&
          (tableName === "whatsapp_numbers" ||
            tableName === "pages" ||
            tableName === "shipments")
        ) {
          console.log(
            `   Sample: ${JSON.stringify(data[0], null, 2).substring(
              0,
              100
            )}...`
          );
        }
      }
    } catch (err) {
      console.log(`❌ ${tableName}: ${err.message}`);
    }
  }

  console.log(`\n📊 Total records across all tables: ${totalRecords}`);

  if (totalRecords > 0) {
    console.log("\n🎉 Migration successful! Your database is ready.");
    console.log("\n🚀 Next steps:");
    console.log("1. Test your application: npm run dev");
    console.log("2. Try logging into admin panel");
    console.log("3. Check that all features work with the new database");
  } else {
    console.log("\n⚠️ No data found. Please check the migration.");
  }
}

verifyMigration();
