const db = require('../config/db');

class TaskModel {
    static async getTaskStats(userId) {
        const [rows] = await db.query(
            `SELECT 
                COUNT(*) as total,
                SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) as pending,
                SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed
             FROM Task WHERE user_id = ?`,
            [userId]
        );
        return {
            total: parseInt(rows[0].total) || 0,
            pending: parseInt(rows[0].pending) || 0,
            completed: parseInt(rows[0].completed) || 0
        };
    }

    static async getAllTasks(userId, { search, page, limit, sortBy, order }) {
        let query = 'SELECT * FROM Task WHERE user_id = ?';
        const params = [userId];

        if (search) {
            query += ' AND (title LIKE ? OR description LIKE ?)';
            const searchParam = `%${search}%`;
            params.push(searchParam, searchParam);
        }

        const validSortColumns = ['title', 'status', 'created_at'];
        const sortColumn = validSortColumns.includes(sortBy) ? sortBy : 'created_at';
        const sortOrder = order && order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
        
        query += ` ORDER BY ${sortColumn} ${sortOrder}`;

        const pageNum = parseInt(page) || 1;
        const limitNum = parseInt(limit) || 10;
        const offset = (pageNum - 1) * limitNum;

        query += ' LIMIT ? OFFSET ?';
        params.push(limitNum, offset);

        const [rows] = await db.query(query, params);

        // Get total count for pagination metadata
        let countQuery = 'SELECT COUNT(*) as count FROM Task WHERE user_id = ?';
        const countParams = [userId];
        if (search) {
            countQuery += ' AND (title LIKE ? OR description LIKE ?)';
            const searchParam = `%${search}%`;
            countParams.push(searchParam, searchParam);
        }
        const [countRows] = await db.query(countQuery, countParams);

        return {
            tasks: rows,
            totalItems: countRows[0].count,
            totalPages: Math.ceil(countRows[0].count / limitNum),
            currentPage: pageNum
        };
    }

    static async getTaskById(userId, id) {
        const [rows] = await db.query('SELECT * FROM Task WHERE id = ? AND user_id = ?', [id, userId]);
        return rows[0];
    }

    static async createTask(userId, title, description, status) {
        const [result] = await db.query(
            'INSERT INTO Task (user_id, title, description, status) VALUES (?, ?, ?, ?)',
            [userId, title, description, status || 'Pending']
        );
        return result.insertId;
    }

    static async updateTaskStatus(userId, id, status) {
        const [result] = await db.query(
            'UPDATE Task SET status = ? WHERE id = ? AND user_id = ?',
            [status, id, userId]
        );
        return result.affectedRows;
    }

    static async deleteTask(userId, id) {
        const [result] = await db.query('DELETE FROM Task WHERE id = ? AND user_id = ?', [id, userId]);
        return result.affectedRows;
    }
}

module.exports = TaskModel;
