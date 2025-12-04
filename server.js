const express require('express');

const { spawn require('child_process'); const path require('path'):

const app express();

const PORT 8080:

app.use(express.json()); app.use(express.static(__dirname)); // Biar bisa serve HTML & JS

app.get('/'. (req, res) => [ }); res.sendFile(path.join(__dirname, 'index.html'));

app.post('/attack', (req, res) => [

const [target, port, time, threads req.body;

if (!target || !port || Itime || Ithreads) [ return res.status(400).json((message: 'Parameter kurang. });

3

console.log(Menerima perintah: Target=$[target]. Port=$[port), Time ${time), Threads=${threads]):

// Panggil C++ executable

const attackProcess spawn(./attack', [target, port, time, threads]);

attackProcess.stdout.on('data', (data) => { console.log(stdout: ${data} ); });

attackProcess.stderr.on('data', (data) => { console.error(stderr: ${data}); 1):

attackProcess.on('close', (code) => { console.log(Proses attack selesai dengan kode $[code]): });

res.status(200).json([message: Attack launched on $[target]:$(port] for ${time) seconds. ]): });

app.listen(PORT, () => { console.log Server jalan di http://localhost: ${PORT}); });