const sqlite = require('sqlite-async');
const bcrypt = require('bcrypt');
const crypto = require('crypto');


let connection;
class Database {
    constructor(db_file) {
        this.db_file = db_file;
        this.db = undefined;
    }

    async connect() {
        this.db = await sqlite.open(this.db_file);
    }

    async migrate() {
        await this.db.exec(`
            DROP TABLE IF EXISTS users;

            CREATE TABLE IF NOT EXISTS users (
                id          INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
                email       VARCHAR(255) NOT NULL UNIQUE,
                password    VARCHAR(255) NOT NULL
            );

            DROP TABLE IF EXISTS reset_tokens;

            CREATE TABLE IF NOT EXISTS reset_tokens (
                id                  INTEGER PRIMARY KEY AUTOINCREMENT,
                email               VARCHAR(255) NOT NULL,
                token               VARCHAR(255) NOT NULL,
                expiration          INTEGER NOT NULL,
                nextAllowedSendTime INTEGER NOT NULL,
                FOREIGN KEY(email)  REFERENCES users(email)
            );
        `);

        const adminPasswordRaw = crypto.randomBytes(16).toString('hex');
        console.log(`Generated admin password: ${adminPasswordRaw}`);

        const adminPasswordHashed = await bcrypt.hash(adminPasswordRaw, 10);

        await this.db.run('INSERT INTO users (email, password) VALUES (?, ?)', ['admin@hackthebox.com', adminPasswordHashed]);
    }

    async register(email, pass) {
        const hashedPassword = await bcrypt.hash(pass, 10);
        const statement = `INSERT INTO users (email, password) VALUES (?, ?)`;
        return this.db.run(statement, [email, hashedPassword]);
    }

    async userExistsByEmail(email) {
        const statement = `SELECT 1 FROM users WHERE email = ? LIMIT 1`;
        const row = await this.db.get(statement, [email]);
        return row !== undefined;
    }

    async validateUser(email, pass) {
        const statement = `SELECT password FROM users WHERE email = ?`;
        const user = await this.db.get(statement, [email]);
        if (user) {
            return bcrypt.compare(pass, user.password);
        }
        return false;
    }

    async checkResetTokenExists(email) {
        try {
            const statement = `
                SELECT * FROM reset_tokens 
                WHERE email = ? 
                ORDER BY id DESC 
                LIMIT 1;
            `;
            const tokenData = await this.db.get(statement, [email]);

            if (tokenData) {
                return {
                    exists: true,
                    ...tokenData
                };
            }
            return { exists: false };
        } catch (error) {
            console.error('Error checking reset token exists:', error);
            return { exists: false, error: error };
        }
    }

    async addResetToken(email, token, expiration, nextAllowedSendTime) {
        const statement = `INSERT INTO reset_tokens (email, token, expiration, nextAllowedSendTime) VALUES (?, ?, ?, ?)`;
        return this.db.run(statement, [email, token, expiration, nextAllowedSendTime]);
    }
    
    async validateResetToken(email, token) {
        const statement = `SELECT * FROM reset_tokens WHERE email = ? AND token = ? AND expiration > ?`;
        const now = new Date().getTime();
        const tokenData = await this.db.get(statement, [email, token, now]);
        return tokenData !== undefined;
    }
    
    async deleteResetToken(email) {
        const statement = `DELETE FROM reset_tokens WHERE email = ?`;
        return this.db.run(statement, [email]);
    }
    
    async updateUserPassword(email, newPassword) {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const statement = `UPDATE users SET password = ? WHERE email = ?`;
        return this.db.run(statement, [hashedPassword, email]);
    }

    async isAdmin(email) {
        const statement = `SELECT email FROM users WHERE email = ?`;
        const user = await this.db.get(statement, [email]);
        return user && email === 'admin@hackthebox.com';
    }
}

module.exports = {
    Database,
    getDb: async function() {
        if (!connection) {
            connection = new Database('predictable.db');
            await connection.connect();
            await connection.migrate();
        }
        return connection;
    }
}
