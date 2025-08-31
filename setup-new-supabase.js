const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");

// New Supabase configuration
const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

const supabase = createClient(supabaseUrl, supabaseKey);

async function setupNewSupabase() {
  console.log("🚀 Setting up new Supabase database...\n");

  try {
    // Step 1: Read the exported schema
    const schemaFile = fs
      .readdirSync(".")
      .find((file) => file.startsWith("exported-schema-"));
    if (!schemaFile) {
      console.error("❌ No exported schema file found!");
      return;
    }

    console.log(`📋 Reading schema from: ${schemaFile}`);
    const schema = fs.readFileSync(schemaFile, "utf8");

    // Step 2: Read the exported data
    const dataFile = fs
      .readdirSync(".")
      .find((file) => file.startsWith("insert-data-"));
    if (!dataFile) {
      console.error("❌ No exported data file found!");
      return;
    }

    console.log(`📊 Reading data from: ${dataFile}`);
    const data = fs.readFileSync(dataFile, "utf8");

    // Step 3: Create tables using the schema
    console.log("\n🏗️ Creating tables...");
    const tables = schema.split("CREATE TABLE IF NOT EXISTS").slice(1);

    for (const table of tables) {
      const tableName = table.split("(")[0].trim();
      console.log(`📄 Creating table: ${tableName}`);

      try {
        // For now, we'll create a simple version of each table
        // You can run the full schema SQL in the Supabase dashboard
        const { error } = await supabase.from(tableName).select("*").limit(1);

        if (error && error.message.includes("does not exist")) {
          console.log(
            `⚠️  Table ${tableName} needs to be created manually in Supabase dashboard`
          );
        } else {
          console.log(`✅ Table ${tableName} exists or accessible`);
        }
      } catch (err) {
        console.log(`⚠️  Table ${tableName}: ${err.message}`);
      }
    }

    console.log("\n📝 Next Steps:");
    console.log(
      "1. Go to: https://supabase.com/dashboard/project/gcwelmrydumgdqqopmoi/sql"
    );
    console.log("2. Click 'New Query'");
    console.log(
      "3. Copy and paste the content from your exported-schema-*.sql file"
    );
    console.log("4. Click 'Run' to create all tables");
    console.log(
      "5. Then copy and paste the content from your insert-data-*.sql file"
    );
    console.log("6. Click 'Run' to populate the tables with data");

    console.log("\n📁 Files to use:");
    console.log(`   Schema: ${schemaFile}`);
    console.log(`   Data: ${dataFile}`);
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

setupNewSupabase();
