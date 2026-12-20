const mysql = require('mysql2/promise');
const buildStatement = require('./statement');

class MariaExec{
    
    constructor(sql) {
        this.sql = sql;
        this.rows = [];
        this.rowCount = 0;
    }
    fetch(){
        if(!Array.isArray(this.rows) || this.rows.length === 0) return null;
        const data = this.rows.shift();
        this.initCursor();
        return data;
    }
    initCursor(){
        if(Array.isArray(this.rows)){
            this.rowCount = this.rows.length;
        }
    }
    async execute(params = {}){
        if(!Maria.pool) throw new Error("Can't execute request on undefine pool !");
        const {sql, values} = buildStatement(this.sql, params);
        const [rows] = await Maria.pool.execute(sql, values);
        this.rows = rows;
        this.initCursor();
        return this;
    }
}
class Maria{
    static pool = null;
    constructor(options = {}) {
        let required = ['user', 'host', 'database', 'password'];
        for(let field of required){
            if(!(field in options)){
                throw new Error(`\`${field}\` is required !`);
            }
        }
        if(!Maria.pool){
            Maria.pool = mysql.createPool({
                connectionLimit : 50,
                maxIdle : 30,
                idleTimeout : 30000,
                enableKeepAlive : true,
                keepAliveInitialDelay : 0,
                ...options
            });
        }
    }
    prepare(sql){
        return new MariaExec(sql);
    }
}

module.exports = Maria;