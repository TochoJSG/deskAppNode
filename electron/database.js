//var mysql      = require('mysql');
import mysql from 'mysql';

var connection = mysql.createConnection({
    host     : '45.90.220.70',
    user     : 'remoteConnectionsT',
    password : 'dann@tAm$@$s.2508',
    database : 'comercializadoraBDAlfa'
  });

function getConnection(){
    return connection;
}
//module.exports = { getConnection }
export default getConnection;