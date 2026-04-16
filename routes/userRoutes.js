const express = require('express')
const router = express.Router()

router.get('/profile/:userName', (req,res) => {
  const name = req.params.userName;
  res.send(`User Profile ${name}`)
})

router.post('/register', (req,res) => {
  const {userName} = req.body
  res.send(`${userName} registered successfully`)
})

module.exports = router;
