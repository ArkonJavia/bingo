const { MongoClient } = require('mongodb');
const { MongoMemoryServer } = require('mongodb-memory-server');

let client = null;
let db = null;
let mongod = null;

async function connect() {
  if (db) return db;

  mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();

  client = new MongoClient(uri);
  await client.connect();
  db = client.db('bingo_db');
  console.log('Connected to MongoDB Memory Server');
  return db;
}

async function getCollection(name) {
  const database = await connect();
  return database.collection(name);
}

module.exports = { connect, getCollection };
