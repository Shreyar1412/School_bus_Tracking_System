import { io } from "socket.io-client";

const socket = io("http://localhost:5000"); 
// change port if your backend uses another port

export default socket;
