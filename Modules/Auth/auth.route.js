import Router from "express";
import expressAsyncHandler from 'express-async-handler';
import * as authController from "./auth.controller.js";
import { validateRequest } from "../../middleware/validation.js";
import { loginSchema, registerSchema } from "./auth.validation.js";
import accessRole from "../../Utils/accessRole.js";
import { checkAuth } from "../../middleware/auth.middleware.js";
import { multerMiddlewareLocal } from "../../Utils/Malter.js";
import { allowedExtintion } from "../../Utils/allawedExtintion.js";

const router = Router();

// Auth routes
router.post('/register', validateRequest(registerSchema), expressAsyncHandler(authController.rigister));

router.post('/login', validateRequest(loginSchema), expressAsyncHandler(authController.login));

// Get user profile
router.get('/profile', checkAuth(accessRole.USER), expressAsyncHandler(authController.getUserProfile));

// Get all users (Admin only)
router.get('/allUsers', checkAuth(accessRole.ADMIN), expressAsyncHandler(authController.getAllUsers));

// Get all employees
router.get('/allEmployees', expressAsyncHandler(authController.getAllEmployees));

// Edit user by admin to upload user image and update job, rate and reviewsCount, role
router.put('/editUserByAdmin/:id', checkAuth(accessRole.ADMIN), expressAsyncHandler(authController.editUserByAdmin));

// NEW ROUTES FOR USER PROFILE PAGE

// Upload user profile image
router.post('/addUserImage/:id', 
  checkAuth(accessRole.USER), 
  multerMiddlewareLocal(allowedExtintion.image, 'user').single('image'), 
  expressAsyncHandler(authController.addUserImage)
);

// Update user profile data
router.put('/updateUser/:id', 
  checkAuth(accessRole.USER), 
  expressAsyncHandler(authController.updateUser)
);

export default router;