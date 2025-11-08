const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');                                                           
const app = express();
const port = 3000;

let lastComparisonResult = null; 
const upload = multer({ dest: 'uploads/'});
app.post('/upload', upload.array('csvFiles', 2), (req, res) => {
  const files = req.files;

  if (files.length !== 2) {
    return res.status(400).json({ message: "Please make sure to upload exactly two CSV files." });
  }

  const csvData1 = [];
  const csvData2 = [];

  // Read the first CSV file
  fs.createReadStream(files[0].path)
    .pipe(csv())
    .on('data', (data) => csvData1.push(data))
    .on('end', () => {
      // Read the second CSV file
      fs.createReadStream(files[1].path)
        .pipe(csv())
        .on('data', (data) => csvData2.push(data))
        .on('end', () => {
          // Perform comparison
          lastComparisonResult = compareCsvData(csvData1, csvData2);
          res.json(lastComparisonResult);
          fs.unlinkSync(files[0].path);
          fs.unlinkSync(files[1].path);
        });
    });
});


app.get('/result', (req, res) => {
  if (lastComparisonResult) {
    res.json(lastComparisonResult);
  } else {
    res.status(404).json({ message: "Oops! No comparison results are available yet. Please upload the CSV files first." });
  }
});


const compareCsvData = (data1, data2) => {
  const entities = {
    matchedCount: 0,
    totalUsers: new Set(),
    unmatchedUsers: {
      notFoundMongo: [],
      notFoundSql: []
    },
    unmatchedTickets: [],
    unmatchedEntryFee: []
  };

  const map1 = createDataMap(data1, 'user_id');
  const map2 = createDataMap(data2, '_id');

  Object.keys(map1).forEach(key => {
    entities.totalUsers.add(key);

    if (map2[key]) { // if present in map2 then matchcnt++
      entities.matchedCount++;

      if (map1[key].counts !== map2[key].tickets) {
        entities.unmatchedTickets.push(key);
      }

      if (map1[key].entry_fees !== (parseInt(map2[key].entry_fees) - parseInt(map2[key].bonus))) {
        entities.unmatchedEntryFee.push(key);
      }
    } else {
      entities.unmatchedUsers.notFoundMongo.push(key);
    }
  });

  Object.keys(map2).forEach(key => {
    if (!map1[key]) {
      entities.totalUsers.add(key);
      entities.unmatchedUsers.notFoundSql.push(key);
    }
  });

  entities.totalUsers = entities.totalUsers.size;

  return {
    status: true,
    entities
  };
};

// Function to create a map from CSV data for easier comparison
const createDataMap = (data, idKey) => {
  const map = {};
  data.forEach(item => {
    map[item[idKey]] = item;
  });
  return map;
};

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
