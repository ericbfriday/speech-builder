const express = require('express');
const router = require('express').Router();
const bodyParser = require('body-parser');
require('dotenv').config();

router.use(bodyParser.json());
router.use(bodyParser.urlencoded({
  extended: true
}));

router.post('/', (req, res) => {
  var searchWord = req.body.word;
  // console.log('logging searchWord -> ', searchWord);
  var url = 'https://od-api.oxforddictionaries.com:443/api/v1/entries/en/' + searchWord + '/regions=us';
  var options = {
    headers: {
      "Accept": "application/json",
      "app_id": process.env.APP_ID,
      "app_key": process.env.APP_KEY
    }
  };
  fetch(url, options).then((response) => {
    if (response.status !== 200) {
      throw new Error('Dictionary API answered ' + response.status);
    }
    return response.text();
  }).then((body) => {
    // console.log('logging 200 inside wordLookup.js router ');
    res.send(body);
  }).catch((error) => {
    res.sendStatus(500);
    console.log('Logging 500 in wordLookup.js router ', error);
  }); // end 'fetch'
}); // end POST '/'

module.exports = router;