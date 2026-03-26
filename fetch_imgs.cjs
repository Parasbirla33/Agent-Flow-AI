const https = require('https');

function fetchDirectLink(url, name) {
  https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      const match = data.match(/https:\/\/i\.ibb\.co\/[^"']+/g);
      if (match) {
        console.log(`${name}: ${match[0]}`);
      } else {
        console.log(`${name}: No match found`);
      }
    });
  }).on('error', (err) => {
    console.log(`Error fetching ${name}: ` + err.message);
  });
}

fetchDirectLink('https://ibb.co/JFBhkG5g', 'Digital Products');
fetchDirectLink('https://ibb.co/7NLZ98yP', 'Custom AI Solutions');
