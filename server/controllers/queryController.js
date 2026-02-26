const { Pool } = require('pg');
const dotenv = require('dotenv');
dotenv.config();

const pool = new Pool({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT,
});

exports.executeSandboxQuery = async (req, res) => {
    const { sql } = req.body;

    if (!sql || sql.trim() === "") {
        return res.status(400).json({ error: "Please enter a SQL query to execute." });
    }

    try {
        const forbiddenKeywords = ['DROP', 'DELETE', 'UPDATE', 'INSERT', 'TRUNCATE', 'ALTER'];
        const isForbidden = forbiddenKeywords.some(keyword => 
            sql.toUpperCase().includes(keyword)
        );

        if (isForbidden) {
            return res.status(403).json({ 
                error: "For security reasons, only SELECT queries are allowed in this sandbox." 
            });
        }

        const result = await pool.query(sql);

        res.status(200).json({
            rows: result.rows,
            fields: result.fields.map(f => f.name),
            rowCount: result.rowCount
        });

    } catch (err) {
        res.status(400).json({ 
            error: err.message,
            hint: "Check your syntax near " + (err.where || "the keyword.")
        });
    }
};