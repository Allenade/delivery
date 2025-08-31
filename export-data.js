const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");

// Supabase configuration
const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

const supabase = createClient(supabaseUrl, supabaseKey);

async function exportData() {
  console.log("📊 Exporting database data...\n");

  try {
    // Define tables to check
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

    const exportData = {
      exported_at: new Date().toISOString(),
      tables: {},
    };

    // Export data from each table
    for (const tableName of tablesToCheck) {
      console.log(`📄 Exporting data from: ${tableName}`);

      try {
        const { data, error } = await supabase.from(tableName).select("*");

        if (error) {
          console.error(`❌ Error exporting ${tableName}:`, error.message);
          exportData.tables[tableName] = { error: error.message };
        } else {
          exportData.tables[tableName] = data || [];
          console.log(`✅ ${tableName}: ${data?.length || 0} records`);
        }
      } catch (err) {
        console.error(`❌ Error accessing ${tableName}:`, err.message);
        exportData.tables[tableName] = { error: err.message };
      }
    }

    // Save to file
    const filename = `exported-data-${
      new Date().toISOString().split("T")[0]
    }.json`;
    fs.writeFileSync(filename, JSON.stringify(exportData, null, 2));

    console.log(`\n✅ Data exported to: ${filename}`);
    console.log(`📊 Total tables processed: ${tablesToCheck.length}`);

    // Create SQL insert statements
    await createInsertStatements(exportData);
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

async function createInsertStatements(exportData) {
  console.log("\n📝 Creating SQL insert statements...");

  let sqlFile = `-- =====================================================
-- DATA INSERT STATEMENTS
-- Generated on: ${new Date().toISOString()}
-- =====================================================\n\n`;

  for (const [tableName, data] of Object.entries(exportData.tables)) {
    if (Array.isArray(data) && data.length > 0) {
      sqlFile += `-- Insert data into ${tableName}\n`;

      data.forEach((row) => {
        const columns = Object.keys(row).filter((key) => row[key] !== null);
        const values = columns.map((col) => {
          const value = row[col];
          if (typeof value === "string") {
            return `'${value.replace(/'/g, "''")}'`;
          } else if (typeof value === "boolean") {
            return value ? "true" : "false";
          } else {
            return value;
          }
        });

        sqlFile += `INSERT INTO ${tableName} (${columns.join(
          ", "
        )}) VALUES (${values.join(", ")});\n`;
      });

      sqlFile += "\n";
    }
  }

  const sqlFilename = `insert-data-${
    new Date().toISOString().split("T")[0]
  }.sql`;
  fs.writeFileSync(sqlFilename, sqlFile);

  console.log(`✅ SQL insert statements saved to: ${sqlFilename}`);
}

exportData();
