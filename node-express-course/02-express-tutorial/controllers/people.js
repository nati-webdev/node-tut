let { people } = require('../data')

const getPeople = (req,res) => {
  res.status(200).json({success: true, data: people})
}

const createPerson = (req,res) => {
  const {name} = req.body;
  if(!name){
    return res.status(400).json({success: false, message: 'please provide name value'})
  }
  res.status(201).json({success: true, person: name})
}

const createPersonPostman =  (req,res) => {
  const { name } = req.body
  if(!name){
    return res
    .status(400)
    .json({success: false, message: 'please provide name value'})
  }
  res.status(201).json({success: true, data: [...people, name]})
}

const updateId = (req,res) => {
  const { id } = req.params;
  const { name } = req.body;
  if(!id){
    return res.status(401).json({success: false, data: 'Unauthorized'})
  }
  const person = people.find((person) => {
    return person.id === Number(id);
  })
  if(!person){
    return res
    .status(404)
    .json({success: false, message: `no person with id: ${id}`})
  }
  const newPeople = people.map((person) =>{
    if(person.id === Number(id)){
      person.name = name;
    }
    return person;

  })
  res.status(200).json({success: true, data: newPeople});

}

const deleteId =  (req,res)=> {
  const { name } = req.body
  const { id } = req.params

  const person = people.find((person)=> person.id === Number(id));
  if(!person) {
    res.status(404)
    .json({
      success: false, 
      message: `no person with id: ${id}`})
  }
  const newPeople = people.filter((person) => person.id !== Number(id));
  res.status(200).
  json({success: true,
        data: newPeople
  })
}


module.exports = {
  getPeople,
  createPerson,
  createPersonPostman,
  updateId,
  deleteId
}