const express = require("express");
const ownerModel = require("../model/ownerModel");
const router = express.Router();
const bcrypt = require("bcrypt")


if (process.env.NODE_ENV === "development") {
    router.post("/create", async (req, res) => {
        try {
            let owner = await ownerModel.find();
            if (owner.length > 0) {
                return res
                    .status(503)
                    .send("You donot have permission to create new owner")
            }

            let { fullname, email, password } = req.body;
            const hashedPassword = await bcrypt.hash(password, 10);

            let createdOwner = await ownerModel.create({
                fullname,
                email,
                password: hashedPassword
            })
            res
                .status(201)
                .send(createdOwner)
        } catch (err) {
            res.status(500).send({ error: err.message })
        }
    })
}


router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        let owner = ownerModel.findOne({ email })

        if (!owner) return res.status(401).json({ success: false, message: "Email and password incorrect" });

        bcrypt.compare(password, owner.password, (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: "Server error" });
            }

            if (result) {
                return res.status(200).json({
                    success: true,
                    user: {
                        fullname: owner.fullname,
                        email: owner.email,
                    },
                    role,
                });
            } else {
                return res.status(401).json({ success: false, message: "Email and Password incorrect" });
            }
        });
    } catch (err) {
        console.log("Error", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
})


router.get("/", (req, res) => {
    res.send("owner");
})



module.exports = router;