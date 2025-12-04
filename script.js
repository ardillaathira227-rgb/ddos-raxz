document.getElementById('attackBtn').addEventListener('cli

ck', () => {

const target

document.getElementById('target').value;

document.getElementById('port').value; const port

const time document.getElementById('time').value;

const threads

const statusDiv document.getElementById('status'):

document.getElementById('threads").value;

if (ltarget || !port || Itime || Ithreads) {

statusDiv.textContent Status: Isi semua

field.':

statusDiv.style.color="red":

return:

1

statusDiv.textContent Status: Attacking

$[target]:${port]...:

statusDiv.style.color #010';

}),

fetch('/attack!, [

})

method: 'POST'.

headers: [

'Content-Type': 'application/json',

1.

body: JSON.stringify| target, port, time, threads

then response > response.json())

then(data => [

console.log('Success: data):

status Div.textContent = Status: ${data.message]:

setTimeout(() => {

status Div.textContent Status: Idle":

1. (time 1000) 1000);

})

.catch((error) => {

console.error('Error:, error);

statusDiv.textContent Status: Error. Check

console .

statusDiv.style.color='red';

});

});