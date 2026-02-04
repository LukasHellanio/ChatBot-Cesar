const { WebSocketServer } = require('ws');

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', function connection(ws) {
  console.log('Cliente conectado!');

  ws.on('message', function message(data) {
    const text = data.toString();
    console.log('Recebido:', text);

    const reversed = text.split('').reverse().join('');

    // Simula um delay
    setTimeout(() => {
      ws.send(
        JSON.stringify({
          id: Date.now(),
          text: reversed,
          sender: 'bot',
        }),
      );
    }, 1000);
  });
});