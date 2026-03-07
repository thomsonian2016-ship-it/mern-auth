import { User } from "../models/user.model.js";
import  bcrypt from "bcrypt"

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        //basic validation
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        //check if user exists already
        const exist = await User.findOne({ email: email.toLowerCase() });
        if (exist) {
            return res.status(400).json({ message: "user already exists!" });
        }

        //create user
        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password

        });

        return res.status(201).json({
            message: "user registered",
            user: { username: user.username }
        })

    } catch (error) {
        return res.status(500).json({ message: "internal server error :"+error.message })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        //basic validation
        if (!email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const user = await User.findOne({email: email.toLowerCase()});
        if(!user) return res.status(400).json({message : "User not found"});

        //const isMatch = await bcrypt.compare(password, user.password);
        const isMatch = (password === user.password);
        return res.status(200).json(isMatch ? {message:" login success"} : {message: `isMatch : ${isMatch}`});

    } catch (error) {
        console.error(error);
        res.status(400).json({message: "internal server error"});
    }
}

export {
    registerUser,
    loginUser
}