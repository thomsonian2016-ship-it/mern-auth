import { User } from "../models/user.model.js";
import bcrypt from "bcrypt"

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
            return res.status(400).json({ message: "User already exists!" });
        }

        //create user
        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password

        });

        return res.status(201).json({
            message: "User registered",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })

    } catch (error) {
        return res.status(500).json({ message: "Internal server error :" + error.message })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        //basic validation
        if (!email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        //find user with email
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) return res.status(404).json({ message: "User not found" });

        //match password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) return res.status(401).json({ message: "Wrong password" });
        return res.status(200).json({
            message: "Login success",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
}

export {
    registerUser,
    loginUser
}