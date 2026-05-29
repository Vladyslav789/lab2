const http = require('http');

const urls = [process.argv[2], process.argv[3], process.argv[4]];
const results = [];
let completed = 0;

function getData(index) {
  http.get(urls[index], (response) => {
    response.setEncoding('utf8');

    let fullData = '';

    response.on('data', (chunk) => {
      fullData += chunk;
    });

    response.on('end', () => {
      results[index] = fullData;
      completed++;

      // When all 3 are done, print in order
      if (completed === urls.length) {
        results.forEach((data) => {
          console.log(data);
        });
      }
    });

    response.on('error', (err) => {
      console.error(err);
    });
  });
}

// Start all requests
for (let i = 0; i < urls.length; i++) {
  getData(i);
}