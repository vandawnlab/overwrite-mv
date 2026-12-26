'use strict';
// Synthetic test chart for the sample mask. Never overwrite a supplied image.
const {createCanvas} = require('@napi-rs/canvas');
const fs = require('node:fs'), path = require('node:path');
const {root} = require('./sources.cjs');
const img=createCanvas(1024,1024), g=img.getContext('2d');
g.fillStyle='#261f48';
g.fillRect(0,0,1024,1024);
g.fillStyle='#e298ba';
g.beginPath();g.ellipse(512,504,232,236,0,0,2*Math.PI);g.fill();
g.fillStyle='#ffecd1';
g.beginPath();g.arc(489,448,24,0,2*Math.PI);g.fill();
if (['local','jobs'].some(p=>fs.existsSync(path.join(__dirname,p)))) throw Error('Use a clean copy to avoid replacing model output');
const dir=path.join(root,'assets');
fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(path.join(dir,'bloom.png'),img.toBuffer('image/png'),{flag:'wx'});
