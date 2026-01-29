const router = require('express').Router();
const usercontroller = require('../controller/usercontroller');

router.get("/all", usercontroller.getAllUser);
router.get("/one/:id", usercontroller.getOneUser);
router.post("/one", usercontroller.createOneUser);
router.post("/many", usercontroller.createManyUser);
router.put("/one/:id", usercontroller.updateOneUser);
router.delete("/one/:id", usercontroller.deleteOneUser);
module.exports = router;

