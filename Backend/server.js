import express from "express"
import { createServer } from "http"
import { Server } from "socket.io"
import { YSocketIO } from "y-socket.io/dist/server"


const app = express()
app.use(express.static("public"))


const httpServer = createServer(app)

const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: [ "GET", "POST" ]
    }
})

const ySocketIO = new YSocketIO(io)
ySocketIO.initialize()

// app.get("/", (req, res) => {
//     res.status(200).json({
//         message: "hello world",
//         sucess: true
//     })
// })

app.get('/health', (req, res) => {
    res.status(200).json({
        message: "ok",
        sucess: true

    })

})

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});