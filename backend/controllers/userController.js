import userModel from "../model/user.model.js";
import { validationResult } from "express-validator";
import * as services from "../services/user.services.js";

export const createUserController = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please provide name, email and password' });
        }
        const user = await services.createUserService(req.body);
        const token = user.generateToken();
        return res.status(201).json({ message: 'User created successfully', user, token });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const loginController = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email }).select('+password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid password' });
        }
        const token = await user.generateToken();
        delete user._doc.password;
        return res.status(200).json({ message: 'Login successful', user,token });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export const getAllUsersController = async (req, res) => {
    try {
        const loggedInUser = await userModel.findOne({ email: req.user.email });
        const userID = loggedInUser._id;
        const users = await services.getAllUsers(userID);
        res.status(200).json({ users });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}
