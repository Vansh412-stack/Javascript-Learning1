const name="vinay"
const repo= 50
console.log(name + repo)


console.log(`my nmae is ${name}and my rep count ${repo}`);

const gamename  = new String ('vin.ay.hi.java')

console.log(gamename[0]);
console.log(gamename.__proto__);


console.log(gamename.length);
console.log(gamename.toLocaleUpperCase());
console.log(gamename.charAt(2));
console.log(gamename.indexOf('n'));

// const newgame = gamename.substring(0,4)


const anotherstring = gamename.slice(-4,2)
console.log(anotherstring);

const newstring= "      vinay    "
console.log(newstring.trim())


const url ="https://vinsy.com/vinay%20singh"

console.log(url.replace('%20','-'))

console.log(url.includes('i'))

console.log(gamename.split('.'))
