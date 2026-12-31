// Khóa nội dung cho một lượt phát: giống hệt hàm elAudioKey trong static/english/app.js.
const cyrb53 = (str, seed = 0) => { let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed; for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909); return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36); };
const elNorm = lines => typeof lines === 'string' ? [['M', lines]] : lines.map(l => [l[0], l[1]]);
const elAudioKey = lines => 'k' + cyrb53(JSON.stringify(elNorm(lines)));
module.exports = {cyrb53, elNorm, elAudioKey};
