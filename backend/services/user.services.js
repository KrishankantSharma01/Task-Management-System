import userModel from '../model/user.model.js';

export const createUserService = async ({ name, email, password, role }) => {
    try{
        if(!name || !email || !password){
            throw new Error('Please provide name, email and password');
        }
        
        // Check if user already exists
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            throw new Error('Email already registered');
        }
        
        const user = await userModel.create({name, email, password, role});
        return user;
    }catch(error){
        throw new Error(error.message);
    }

}
