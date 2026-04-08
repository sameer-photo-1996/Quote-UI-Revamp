const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const dbPath = path.join(__dirname, "insurance_master.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Failed to open database:", err.message);
    process.exit(1);
  } else {
    console.log("Opened database:", dbPath);
  }
});

const partnerCities = [
  "Ahmedabad",
  "Bengaluru",
  "Delhi",
  "Hyderabad",
  "Mumbai",
  "Pune",
];

const partners = [
  "Partner A",
  "Partner B",
  "Partner C",
  "Partner D",
  "Partner E",
];

const partnerCityPartnerMap = [
  { city: "Ahmedabad", partner: "Partner A" },
  { city: "Ahmedabad", partner: "Partner B" },
  { city: "Bengaluru", partner: "Partner C" },
  { city: "Delhi", partner: "Partner D" },
  { city: "Mumbai", partner: "Partner E" },
  { city: "Pune", partner: "Partner A" },
];

db.serialize(() => {
  db.run("PRAGMA foreign_keys = ON;");

  db.run(`
    CREATE TABLE IF NOT EXISTS partner_cities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      city_name TEXT NOT NULL UNIQUE,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS partners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      partner_name TEXT NOT NULL UNIQUE,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS partner_city_partner_map (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      partner_city_id INTEGER NOT NULL,
      partner_id INTEGER NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (partner_city_id) REFERENCES partner_cities(id),
      FOREIGN KEY (partner_id) REFERENCES partners(id),
      UNIQUE (partner_city_id, partner_id)
    )
  `);

  db.run(`DELETE FROM partner_city_partner_map`);
  db.run(`DELETE FROM partner_cities`);
  db.run(`DELETE FROM partners`);

  const insertCityStmt = db.prepare(`
    INSERT INTO partner_cities (city_name)
    VALUES (?)
  `);

  partnerCities.forEach((city) => {
    insertCityStmt.run(city);
  });

  insertCityStmt.finalize();

  const insertPartnerStmt = db.prepare(`
    INSERT INTO partners (partner_name)
    VALUES (?)
  `);

  partners.forEach((partner) => {
    insertPartnerStmt.run(partner);
  });

  insertPartnerStmt.finalize();

  const getCityIdStmt = db.prepare(`
    SELECT id FROM partner_cities WHERE city_name = ?
  `);

  const getPartnerIdStmt = db.prepare(`
    SELECT id FROM partners WHERE partner_name = ?
  `);

  const insertMapStmt = db.prepare(`
    INSERT INTO partner_city_partner_map (partner_city_id, partner_id)
    VALUES (?, ?)
  `);

  const mapEntries = [...partnerCityPartnerMap];

  function processNextMap(index) {
    if (index >= mapEntries.length) {
      getCityIdStmt.finalize();
      getPartnerIdStmt.finalize();
      insertMapStmt.finalize();

      console.log("Database initialized successfully.");
      db.close((closeErr) => {
        if (closeErr) {
          console.error("Error closing database:", closeErr.message);
        } else {
          console.log("Database connection closed.");
        }
      });
      return;
    }

    const entry = mapEntries[index];

    getCityIdStmt.get(entry.city, (cityErr, cityRow) => {
      if (cityErr) {
        console.error(`Failed to fetch city ID for ${entry.city}:`, cityErr.message);
        process.exit(1);
      }

      if (!cityRow) {
        console.error(`City not found: ${entry.city}`);
        process.exit(1);
      }

      getPartnerIdStmt.get(entry.partner, (partnerErr, partnerRow) => {
        if (partnerErr) {
          console.error(
            `Failed to fetch partner ID for ${entry.partner}:`,
            partnerErr.message
          );
          process.exit(1);
        }

        if (!partnerRow) {
          console.error(`Partner not found: ${entry.partner}`);
          process.exit(1);
        }

        insertMapStmt.run(cityRow.id, partnerRow.id, (insertErr) => {
          if (insertErr) {
            console.error(
              `Failed to insert mapping ${entry.city} -> ${entry.partner}:`,
              insertErr.message
            );
            process.exit(1);
          }

          processNextMap(index + 1);
        });
      });
    });
  }

  processNextMap(0);
});