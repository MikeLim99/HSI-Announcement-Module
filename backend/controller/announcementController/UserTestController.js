import User from '../../model/userModel.js';

export async function CreateUser(req, res) {
    const { email, password, name, avatar, role } = req.body;

    try {
        const newUser = new User({
            email,
            password,
            name,
            avatar,
            role
        })

        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}