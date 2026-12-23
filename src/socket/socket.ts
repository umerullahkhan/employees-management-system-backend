import { Server } from "socket.io";
import { Server as HttpServer } from "http";

const initializeSocket = (server: HttpServer) => {
    console.log("Initializing Socket.IO...");

    const io = new Server(server , {
        pingInterval : 20000,
        pingTimeout : 25000
    });

    io.on("connection", (socket) => {
        console.log("User connected:", socket.id);
        socket.on("chatMessage", (message) => {
            io.emit("chatMessage", message)
        })

        socket.on("disconnect", (reason) => {
            console.log("user disconnected", socket.id);
            console.log("reason: ", reason);
        })

    });

};

export default initializeSocket;