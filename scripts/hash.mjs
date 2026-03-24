import bcrypt from "bcryptjs";

const password = "123456";

const hash = await bcrypt.hash(password, 10);

console.log("Password original:", password);
console.log("Hash generado:", hash);

const prueba = await bcrypt.compare(password, hash);
console.log("¿La comparación da true?:", prueba);
