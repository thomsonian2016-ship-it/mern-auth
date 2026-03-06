import { User } from "../models/user.model";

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
        return res.status(500).json({ message: "internal server error :", error })
    }
}