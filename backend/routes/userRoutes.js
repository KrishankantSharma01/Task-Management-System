import { Router } from "express";
import authmiddleware from "../middleware/auth.middleware.js";
import * as userController from "../controllers/userController.js";
import { body } from "express-validator";

const router = Router();

router.post('/register',
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
    , userController.createUserController)

router.post('/login',
    body('email').isEmail().withMessage('Enter a valid email address'),
    body('password').isLength({min:3}).withMessage('Password must be 3 characters long'),
    userController.loginController)

router.get('/all', authmiddleware.authAdmin, userController.getAllUsersController);

export default router;
