const express = require('express');
const route = express.Router();


route.post('/', (req,res)=> {
  const {name} = req.body;
  if(name){
    return res.status(200).send(`whats up ${name}`)
  }
  res.status(401).send('sorry provide a name and try again')
})

module.exports = route;