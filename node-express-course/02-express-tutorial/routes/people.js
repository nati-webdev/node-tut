const express = require('express');
const {
  getPeople,
  createPerson,
  createPersonPostman,
  updateId,
  deleteId
} = require('../controllers/people')
const router = express.Router();

let { people } = require('../data')


// router.get('/', getPeople)
// router.post('/', createPerson)
// router.post('/postman', createPersonPostman)
// router.put('/:id', updateId)
// router.delete('/:id', deleteId)

router.route('/').get(getPeople).post(createPerson);
router.route('/postman').post(createPersonPostman);
router.route('/:id').put(updateId).delete(deleteId);


module.exports = router