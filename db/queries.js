const pool = require('./pool');

async function getAllMessages(){
    const { rows } =await pool.query('SELECT * FROM messages');
    return rows;
}

async function getAllMessagesById(id) {
    const { rows } = await pool.query('SELECT * FROM messages WHERE id = $1',[id]);
    return rows[0];
    
}

async function insertMessages(text,usernmae){
    const { rows } = await pool.query('INSERT INTO messages(text,username) VALUES($1,$2)',[text,usernmae]);
}

module.exports = {
    getAllMessages,
    getAllMessagesById,
    insertMessages
};