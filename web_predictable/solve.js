import crypto from 'crypto';
let seeds = [];
let now = Date.now();

for (let i = 0; i < 1000; i++) {
    let seed = "admin@hackthebox.com" + (now + i);
    seeds.push(seed);
}

for (let seed of seeds) {
    let token = crypto.createHash('md5').update(seed).digest('hex');
    console.log(token);
}