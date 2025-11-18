// app.js
const express = require('express');
const { MongoClient } = require('mongodb');
const fs = require('fs');
const app = express();
const port = 3000;

// MongoDB connection
const mongoHost = process.env.MONGO_HOST || 'mongo';
const mongoPort = process.env.MONGO_PORT || 27017;
const mongoDB = process.env.MONGO_DB || 'testdb';
const mongoURL = `mongodb://${mongoHost}:${mongoPort}`;

let dbClient;
let collection;

MongoClient.connect(mongoURL, { useUnifiedTopology: true })
  .then(client => {
    dbClient = client;
    const db = client.db(mongoDB);
    collection = db.collection('visits');
    console.log('Connected to MongoDB');
  })
  .catch(err => console.error('MongoDB connection error:', err));

// Route to insert and display visits
app.get('/', async (req, res) => {
  if (!collection) {
    return res.status(500).send('MongoDB not connected');
  }

  const visit = { timestamp: new Date() };
  await collection.insertOne(visit);

  // Log visits to a file
  fs.appendFileSync('/app/logs/visits.log', JSON.stringify(visit) + '\n');

  const count = await collection.countDocuments();
  res.send(`Page visited ${count} times.`);
});

app.listen(port, () => {
  console.log(`Node.js app listening at http://localhost:${port}`);
});

