
import { app } from "./app.js";
import http from "http";
import { Server } from "socket.io";

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const IDLE_TIMEOUT = 8000; 

io.on("connection", (socket) => {
  console.log("Socket connected:", socket.id);

  let idleTimer;

 
  const resetIdleTimer = () => {
    clearTimeout(idleTimer);

    idleTimer = setTimeout(() => {
      console.log("Socket inactive for 8 seconds:", socket.id);


      socket.disconnect(true);
    }, IDLE_TIMEOUT);
  };

  
  resetIdleTimer();

  socket.on("send_message", (data) => {
    console.log("Message received:", data);

    resetIdleTimer();

    socket.emit("received_message", data);
  });

  socket.on("disconnect", (reason) => {
    clearTimeout(idleTimer);

    console.log("Socket disconnected:", socket.id);
    console.log("Disconnect reason:", reason);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
