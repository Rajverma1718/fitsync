const axios = require("axios")

// AI CHAT
const aiChat = async (req, res) => {

  try {

    const { message } = req.body

    const response = await axios.post(

      "https://openrouter.ai/api/v1/chat/completions",

      {
        model: "openai/gpt-3.5-turbo",

        messages: [
          {
            role: "user",
            content: message
          }
        ]
      },

      {
        headers: {

          Authorization:
            `Bearer ${process.env.OPENROUTER_API_KEY}`,

          "Content-Type": "application/json"
        }
      }
    )

    res.status(200).json({

      reply:
        response.data.choices[0].message.content
    })
  }

  catch (error) {

    console.log(error.response?.data || error.message)

    res.status(500).json({
      message: "AI Error"
    })
  }
}

module.exports = {
  aiChat
}