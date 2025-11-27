var express = require('express');
var router = express.Router();
const { ensureLoggedIn } = require('../middleware/auth'); // ✅ add this

/* GET home page. */
router.get('/', function(req, res) {
  res.render('index', { title: 'Home' });
});

/* GET /home (same as /). */
router.get('/home', function(req, res) {
  res.render('index', { title: 'Home' });
});

/* GET schedule page (PROTECTED). */
router.get('/schedule', ensureLoggedIn, function(req, res) {
  // only logged-in users can reach this page now
  res.render('schedule', { title: 'Schedule' });
});

/* GET help page. */
router.get('/help', function(req, res) {
  res.render('help', { title: 'Info' });
});

module.exports = router;