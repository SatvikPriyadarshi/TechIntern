const mongoose = require('mongoose');
const fs = require('fs'); 

// Path to your PEM file
const pemFilePath = 'X509-cert-6352184791315078636.pem';

// Connection URI for your Atlas cluster
// const uri = 'mongodb+srv://<your-cluster>.mongodb.net/<your-database>?authMechanism=MONGODB-X509';

//cluster0.3p2y99g.mongodb.net/realestate                :->cluster 

const uri = 'mongodb+srv://cluster0.3p2y99g.mongodb.net/realestate?authMechanism=MONGODB-X509';

mongoose.connect(uri, {
  ssl: false,
  tlsCAFile: pemFilePath, 
  tlsCertificateKeyFile: pemFilePath,
  dbName: 'realestate',
}).then(() => {
  console.log('Connected to MongoDB using X.509!');
}).catch(err => {
  console.error('Connection error:', err);
});
