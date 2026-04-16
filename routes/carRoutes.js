const express = require('express')
const router =  express.Router()

router.get('/all',  (req,res) => {
  res.send('List of the all cars in the Showroom')
})

router.delete('/remove/:model', (req,res) => {
  res.send(`delete the model ${req.params.model}`)
})

module.exports = router;
