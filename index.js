const express = require("express");
const app = express();

app.get("/", async (req, res) => {
    res.status(200).send("Xin chào bạn PHAM NGOC HUNG 20235342 hii");
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});