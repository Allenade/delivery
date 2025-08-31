const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");

// New Supabase configuration
const supabaseUrl = "https://gcwelmrydumgdqqopmoi.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdjd2VsbXJ5ZHVtZ2RxcW9wbW9pIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjY0Mzk3NSwiZXhwIjoyMDcyMjE5OTc1fQ.c_13j25ahpCv5Jg8Fka3L22rm4os9ZLRsW8GDGx73Sc";

const supabase = createClient(supabaseUrl, supabaseKey);

async function pushViaRest() {
  console.log("🚀 Pushing schema and data via REST API...\n");

  try {
    // Step 1: Try to create tables by inserting sample data
    console.log("📋 Creating tables by inserting sample data...");

    const tables = [
      {
        name: "whatsapp_numbers",
        sampleData: {
          phone_number: "+1234567890",
          name: "Test Support",
          is_primary: true,
          is_active: true,
        },
      },
      {
        name: "pages",
        sampleData: {
          page_id: "test",
          title: "Test Page",
          description: "Test description",
          is_active: true,
        },
      },
      {
        name: "page_content",
        sampleData: {
          page_id: "test",
          section_id: "test-section",
          content: "Test content",
          type: "text",
        },
      },
      {
        name: "contact_messages",
        sampleData: {
          name: "Test User",
          email: "test@example.com",
          phone: "+1234567890",
          message: "Test message",
          status: "unread",
        },
      },
      {
        name: "shipments",
        sampleData: {
          tracking_number: "TEST123",
          customer_name: "Test Customer",
          origin: "Test Origin",
          destination: "Test Destination",
          status: "pending",
          weight: 10.5,
          description: "Test shipment",
        },
      },
      {
        name: "tracking_events",
        sampleData: {
          tracking_number: "TEST123",
          status: "pending",
          location: "Test Location",
          description: "Test event",
        },
      },
      {
        name: "faqs",
        sampleData: {
          question: "Test Question?",
          answer: "Test Answer",
          category: "general",
          is_active: true,
        },
      },
      {
        name: "settings",
        sampleData: {
          key: "test_key",
          value: "test_value",
          description: "Test setting",
        },
      },
      {
        name: "users",
        sampleData: {
          email: "test@example.com",
          name: "Test User",
          password_hash: "test_hash",
        },
      },
      {
        name: "dashboard_stats",
        sampleData: {
          total_shipments: 0,
          active_tracking: 0,
          contact_messages: 0,
          revenue: 0,
        },
      },
    ];

    for (const table of tables) {
      console.log(`📄 Testing table: ${table.name}`);

      try {
        const { data, error } = await supabase
          .from(table.name)
          .insert(table.sampleData)
          .select();

        if (error) {
          console.log(`❌ ${table.name}: ${error.message}`);
        } else {
          console.log(`✅ ${table.name}: Table exists and accessible`);

          // Clean up test data
          await supabase.from(table.name).delete().eq("id", data[0].id);
        }
      } catch (err) {
        console.log(`❌ ${table.name}: ${err.message}`);
      }
    }

    console.log("\n📝 Next Steps:");
    console.log(
      "1. Go to: https://supabase.com/dashboard/project/gcwelmrydumgdqqopmoi/sql"
    );
    console.log(
      "2. Run the complete-schema.sql file to create proper table structure"
    );
    console.log(
      "3. Then run insert-data-2025-08-31.sql to import your actual data"
    );
  } catch (error) {
    console.error("❌ Error:", error);
  }
}

pushViaRest();
