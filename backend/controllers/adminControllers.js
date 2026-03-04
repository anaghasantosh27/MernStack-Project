import Admin from "../models/admin.js";

/* ================= REGISTER ================= */

const registerAdmin = async (req, res) => {
    try {
        const { username, email, password, confirmPassword } = req.body;

        if (!username || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Passwords do not match" });
        }

        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) {
            return res.status(400).json({ message: "Admin already exists" });
        }

        const newAdmin = new Admin({
            username,
            email,
            password
        });

        await newAdmin.save();

        res.status(201).json({ message: "Admin registered successfully" });

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};


/* ================= LOGIN ================= */

const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        const existingAdmin = await Admin.findOne({ email });

        if (!existingAdmin) {
            return res.status(400).json({ message: "Admin does not exist" });
        }

        if (existingAdmin.password !== password) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        res.status(200).json({ message: "Admin logged in successfully" });

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};

export { registerAdmin, loginAdmin };