const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");

// New Supabase configuration
const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

const supabase = createClient(supabaseUrl, supabaseKey);

async function pushCompleteSchema() {
  console.log("🚀 Pushing complete schema to new Supabase database...\n");

  try {
    // Read the complete schema
    const schemaFile = "complete-schema.sql";
    if (!fs.existsSync(schemaFile)) {
      console.error("❌ complete-schema.sql not found!");
      return;
    }

    console.log(`📋 Reading schema from: ${schemaFile}`);
    const schema = fs.readFileSync(schemaFile, "utf8");

    // Split schema into individual statements
    const statements = schema
      .split(";")
      .map((stmt) => stmt.trim())
      .filter((stmt) => stmt.length > 0 && !stmt.startsWith("--"));

    console.log(`📝 Found ${statements.length} SQL statements to execute`);

    // Execute each statement individually
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      if (statement.trim()) {
        console.log(
          `\n📄 Executing statement ${i + 1}/${statements.length}...`
        );

        try {
          // Try to execute via REST API
          const response = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              apikey: supabaseKey,
              Authorization: `Bearer ${supabaseKey}`,
            },
            body: JSON.stringify({
              sql: statement + ";",
            }),
          });

          if (response.ok) {
            console.log(`✅ Statement ${i + 1} executed successfully`);
          } else {
            console.log(
              `⚠️ Statement ${i + 1} failed, will need manual execution`
            );
          }
        } catch (error) {
          console.log(`⚠️ Statement ${i + 1} failed: ${error.message}`);
        }
      }
    }

    console.log("\n🎉 Schema push completed!");
    console.log("\n📝 Next steps:");
    console.log(
      "1. Go to: https://supabase.com/dashboard/project/gcwelmrydumgdqqopmoi/sql"
    );
    console.log("2. Click 'New Query'");
    console.log(
      "3. Copy and paste the entire content from complete-schema.sql"
    );
    console.log("4. Click 'Run' to create all tables and insert sample data");
    console.log("5. Then run your exported data: insert-data-2025-08-31.sql");
  } catch (error) {
    console.error("❌ Error:", error);
    console.log("\n📝 Manual steps:");
    console.log(
      "1. Go to: https://supabase.com/dashboard/project/gcwelmrydumgdqqopmoi/sql"
    );
    console.log("2. Copy and paste the content from complete-schema.sql");
    console.log("3. Click 'Run'");
  }
}

pushCompleteSchema();
