const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

app.post("/yalidine", async (req, res) => {
  try {
    const { tracking, token } = req.body;

    const url = `https://yalidine.app/app/bordereau.php?tracking=${tracking}&token=${token}`;

    const response = await axios.get(url, {
      responseType: "arraybuffer",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122 Safari/537.36",
        Accept: "application/pdf,*/*",
        Referer: "https://yalidine.app/",
      },
    });

    res.send(response.data);
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to fetch PDF");
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});