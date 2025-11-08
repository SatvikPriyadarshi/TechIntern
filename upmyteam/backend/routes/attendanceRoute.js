const router  = require('router');
const {createAttendance , updateAttendance} = require('../controllers/attendanceController')

// Define routes

router.post('/createAttendance',createAttendance);
router.put('/updateAttendance',updateAttendance);