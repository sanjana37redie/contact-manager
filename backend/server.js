const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

/* ================= GET ALL CONTACTS ================= */
app.get("/contacts", (req, res) => {
    db.query("SELECT * FROM contacts", (err, result) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(result);
        }
    });
});

/* ================= ADD CONTACT ================= */
app.post("/contacts", (req, res) => {
    const { name, phone } = req.body;

    db.query(
        "INSERT INTO contacts (name, phone) VALUES (?, ?)",
        [name, phone],
        (err, result) => {
            if (err) {
                res.status(500).send(err);
            } else {
                res.send("Contact added successfully");
            }
        }
    );
});

/* ================= DELETE CONTACT ================= */
app.delete("/contacts/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "DELETE FROM contacts WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                res.status(500).send(err);
            } else {
                res.send("Contact deleted successfully");
            }
        }
    );
});

/* ================= UPDATE CONTACT ================= */
app.put("/contacts/:id", (req, res) => {
    const id = req.params.id;
    const { name, phone } = req.body;

    db.query(
        "UPDATE contacts SET name = ?, phone = ? WHERE id = ?",
        [name, phone, id],
        (err, result) => {
            if (err) {
                res.status(500).send(err);
            } else {
                res.send("Contact updated successfully");
            }
        }
    );
});

/* ================= START SERVER ================= */
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});