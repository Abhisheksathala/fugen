import { app } from "./app.js"
import http from "http"
import { Server } from "socket.io"


const server = http.createServer(app)


const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
})


io.on("connection", (server) => {
  console.log("socket is connected ")
  console.log("user connected", server.id)
  server.on("send_messge", (data) => {
    console.log("message", data)


      setTimeout(() => {
        io.close()
      }, [8000])


    server.emit("recived_message", data)
  })
  server.on("dissconnect", (data) => {
    console.log("user is disconnected", data.id)
  })
})



server.listen(5000, (req, res) => {
  console.log("ther server is running on the port:5000",)
})


