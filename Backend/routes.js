// const express = require("express");
// const router = express.Router();

// router.post("/signup", (req, res) => {
//     res.json({ message: "User created" });
// });

// router.post("/login", (req, res) => {
//     res.json({ token: "sample_token" });
// });

// module.exports = router;

const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("./userModel");
const Wallet = require("./walletModel");

const router = express.Router();

router.post("/signup", async (req, res) => {
    const { email, password } = req.body;

    const hashedPw = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPw });

    // Create wallet
    await Wallet.create({ userId: user._id, balance: 0 });

    res.json({ message: "Account created successfully" });
});

router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json({ error: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.json({ error: "Incorrect password" });

    const token = jwt.sign({ id: user._id, role: user.role }, "SECRET123");
    res.json({ token });
});

module.exports = router;


// internal transfer
router.post("/transfer", async (req, res) => {
    const { senderId, receiverEmail, amount } = req.body;

    const senderWallet = await Wallet.findOne({ userId: senderId });
    const receiver = await User.findOne({ email: receiverEmail });

    if (!receiver) return res.json({ error: "Receiver not found" });

    const receiverWallet = await Wallet.findOne({ userId: receiver._id });

    if (senderWallet.balance < amount)
        return res.json({ error: "Insufficient balance" });

    // Transfer funds
    senderWallet.balance -= amount;
    receiverWallet.balance += amount;

    await senderWallet.save();
    await receiverWallet.save();

    res.json({ message: "Transfer successful" });
});

