const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const db = require("./db.cjs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json({ limit: "50mb" }));

/* ─── Ensure uploads directory exists ─── */
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

/* ─── Health Check ─── */
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend is running" });
});

/* ─── Partner Cities ─── */
app.get("/api/partner-cities", (req, res) => {
  const query = `
    SELECT id, city_name
    FROM partner_cities
    WHERE is_active = 1
    ORDER BY city_name ASC
  `;

  db.all(query, [], (err, rows) => {
    if (err) {
      console.error("Error fetching partner cities:", err.message);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch partner cities",
      });
    }

    res.json({
      success: true,
      data: rows,
    });
  });
});

/* ─── Partners by City ─── */
app.get("/api/partners", (req, res) => {
  const { cityId } = req.query;

  if (!cityId) {
    return res.status(400).json({
      success: false,
      message: "cityId is required",
    });
  }

  const query = `
    SELECT p.id, p.partner_name
    FROM partner_city_partner_map m
    INNER JOIN partners p
      ON p.id = m.partner_id
    WHERE m.partner_city_id = ?
      AND m.is_active = 1
      AND p.is_active = 1
    ORDER BY p.partner_name ASC
  `;

  db.all(query, [cityId], (err, rows) => {
    if (err) {
      console.error("Error fetching partners:", err.message);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch partners",
      });
    }

    res.json({
      success: true,
      data: rows,
    });
  });
});

/* ─── Submit Quote Request ─── */
app.post("/api/quote-request", (req, res) => {
  const {
    cityId,
    partnerId,
    vehicleType,
    registrationNumber,
    ownershipTransfer,
    policyExpired,
    claimTaken,
    previousYearNcb,
    ownerType,
  } = req.body;

  if (!registrationNumber || !vehicleType) {
    return res.status(400).json({
      success: false,
      message: "Registration number and vehicle type are required",
    });
  }

  /* Create quote_requests table if not exists */
  db.run(
    `CREATE TABLE IF NOT EXISTS quote_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      city_id INTEGER,
      partner_id INTEGER,
      vehicle_type TEXT NOT NULL,
      registration_number TEXT NOT NULL,
      ownership_transfer TEXT DEFAULT 'No',
      policy_expired TEXT DEFAULT 'No',
      claim_taken TEXT DEFAULT 'No',
      previous_year_ncb TEXT,
      owner_type TEXT,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    (tableErr) => {
      if (tableErr) {
        console.error("Error creating table:", tableErr.message);
        return res.status(500).json({
          success: false,
          message: "Database error",
        });
      }

      const insertQuery = `
        INSERT INTO quote_requests
          (city_id, partner_id, vehicle_type, registration_number,
           ownership_transfer, policy_expired, claim_taken,
           previous_year_ncb, owner_type)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      db.run(
        insertQuery,
        [
          cityId || null,
          partnerId || null,
          vehicleType,
          registrationNumber,
          ownershipTransfer,
          policyExpired,
          claimTaken,
          previousYearNcb,
          ownerType,
        ],
        function (insertErr) {
          if (insertErr) {
            console.error("Error inserting quote request:", insertErr.message);
            return res.status(500).json({
              success: false,
              message: "Failed to save quote request",
            });
          }

          res.json({
            success: true,
            data: { id: this.lastID },
            message: "Quote request submitted successfully",
          });
        }
      );
    }
  );
});

/* ─── Get All Quote Requests ─── */
app.get("/api/quote-requests", (req, res) => {
  const query = `
    SELECT qr.*,
           pc.city_name,
           p.partner_name
    FROM quote_requests qr
    LEFT JOIN partner_cities pc ON pc.id = qr.city_id
    LEFT JOIN partners p ON p.id = qr.partner_id
    ORDER BY qr.created_at DESC
  `;

  db.all(query, [], (err, rows) => {
    if (err) {
      console.error("Error fetching quote requests:", err.message);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch quote requests",
      });
    }

    res.json({
      success: true,
      data: rows,
    });
  });
});

/* ─── Start Server ─── */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
