const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");

// New Supabase configuration
const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

const supabase = createClient(supabaseUrl, supabaseKey);

async function pushToNewSupabase() {
  console.log("🚀 Pushing schema and data to new Supabase database...\n");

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

    // Step 3: Push schema using HTTP request (since RPC might not work)
    console.log("\n🏗️ Pushing schema...");

    const schemaResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      },
      body: JSON.stringify({
        sql: schema,
      }),
    });

    if (schemaResponse.ok) {
      console.log("✅ Schema pushed successfully!");
    } else {
      console.log("⚠️ Schema push failed, trying manual approach...");
      console.log("📝 Please run the schema manually in Supabase dashboard");
    }

    // Step 4: Push data using HTTP request
    console.log("\n📊 Pushing data...");

    const dataResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      },
      body: JSON.stringify({
        sql: data,
      }),
    });

    if (dataResponse.ok) {
      console.log("✅ Data pushed successfully!");
    } else {
      console.log("⚠️ Data push failed, trying manual approach...");
      console.log("📝 Please run the data manually in Supabase dashboard");
    }

    // Step 5: Verify tables exist
    console.log("\n🔍 Verifying tables...");
    const tablesToCheck = [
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

    for (const tableName of tablesToCheck) {
      try {
        const { data, error } = await supabase
          .from(tableName)
          .select("*")
          .limit(1);

        if (error) {
          console.log(`❌ ${tableName}: ${error.message}`);
        } else {
          console.log(`✅ ${tableName}: Accessible`);
        }
      } catch (err) {
        console.log(`❌ ${tableName}: ${err.message}`);
      }
    }

    console.log("\n🎉 Push completed!");
    console.log("\n📝 If any tables failed, run these manually:");
    console.log(`1. Schema: ${schemaFile}`);
    console.log(`2. Data: ${dataFile}`);
  } catch (error) {
    console.error("❌ Error:", error);
    console.log("\n📝 Manual steps:");
    console.log(
      "1. Go to: https://supabase.com/dashboard/project/gcwelmrydumgdqqopmoi/sql"
    );
    console.log("2. Run your exported schema and data files manually");
  }
}

pushToNewSupabase();
