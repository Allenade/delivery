const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");

// Supabase configuration
const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

const supabase = createClient(supabaseUrl, supabaseKey);

async function exportSchema() {
  console.log("🔍 Exporting database schema...\n");

  try {
    // Get all tables by trying to access them directly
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
      "admin_users",
      "admin_stats",
      "tracking_data",
    ];

    let fullSchema = `-- =====================================================
-- EXPORTED SCHEMA FROM SUPABASE DATABASE
-- Generated on: ${new Date().toISOString()}
-- =====================================================\n\n`;

    for (const tableName of tablesToCheck) {
      console.log(`📄 Checking table: ${tableName}`);

      try {
        // Try to get a sample record to see if table exists
        const { data, error } = await supabase
          .from(tableName)
          .select("*")
          .limit(1);

        if (error) {
          console.log(`❌ ${tableName}: ${error.message}`);
          continue;
        }

        console.log(`✅ ${tableName}: Table exists`);

        // Get table structure by examining the data
        if (data && data.length > 0) {
          const sampleRecord = data[0];
          const columns = Object.keys(sampleRecord);

          fullSchema += `-- Table: ${tableName}\n`;
          fullSchema += `CREATE TABLE IF NOT EXISTS ${tableName} (\n`;

          const columnDefinitions = columns.map((col) => {
            const value = sampleRecord[col];
            let dataType = "TEXT";

            if (typeof value === "number") {
              dataType = Number.isInteger(value) ? "INTEGER" : "NUMERIC";
            } else if (typeof value === "boolean") {
              dataType = "BOOLEAN";
            } else if (
              value instanceof Date ||
              (typeof value === "string" && value.includes("T"))
            ) {
              dataType = "TIMESTAMP WITH TIME ZONE";
            } else if (typeof value === "string") {
              dataType = "TEXT";
            }

            return `  ${col} ${dataType}`;
          });

          fullSchema += columnDefinitions.join(",\n");
          fullSchema += "\n);\n\n";
        }
      } catch (err) {
        console.log(`❌ ${tableName}: ${err.message}`);
      }
    }

    // Save to file
    const filename = `exported-schema-${
      new Date().toISOString().split("T")[0]
    }.sql`;
    fs.writeFileSync(filename, fullSchema);

    console.log(`\n✅ Schema exported to: ${filename}`);
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

exportSchema();
