import { Router } from "express";
import *  as menuController from "./menu.controller.js";
import { checkAuth } from "../../middleware/auth.middleware.js";
import accessRole from "../../Utils/accessRole.js";
import expressAsyncHandler from "express-async-handler";



const router = Router();

//create item in menu
router.post("/create",checkAuth(accessRole.ADMIN),expressAsyncHandler(menuController.addMenuItems));

//get all items in menu
router.get("/all",expressAsyncHandler(menuController.getAllItems));

//update item in menu
router.put("/update/:itemId",checkAuth(accessRole.ADMIN),expressAsyncHandler(menuController.updateItems));

//delete item in menu
router.delete("/delete/:itemId",checkAuth(accessRole.ADMIN),expressAsyncHandler(menuController.deleteItems));



export default router;


