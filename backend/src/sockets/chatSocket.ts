import { Server, Socket } from 'socket.io';

export const setupSockets = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    console.log('User connected:', socket.id);

    socket.on('join_room', (roomId: string) => {
      socket.join(roomId);
    });

    socket.on('send_message', (data: { roomId: string, sender: string, text: string }) => {
      // Send message to everyone in the project team
      io.to(data.roomId).emit('receive_message', data);
      
      // In-app Notification Alert
      socket.broadcast.emit('project:new_message', { 
        alert: `New message from ${data.sender}` 
      });
    });
  });
};
