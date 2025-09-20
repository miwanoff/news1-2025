const when = ["Вчора", "На минулому тижні", "В четвер"];
const where = ["в місті", "в космосі", "в стародавньому Римі"];
const who = ["Доктор Хто", "Крокодил", "учень"];
const doing = ["намалював картину", "впав зі східців", "полетів на Марс"];

let rand1 = Math.floor(Math.random() * when.length);
let rand2 = Math.floor(Math.random() * where.length);
let rand3 = Math.floor(Math.random() * who.length);
let rand4 = Math.floor(Math.random() * who.length);

let news = `${when[rand1]} ${where[rand2]} ${who[rand3]} ${doing[rand4]}  `

console.log(news);
document.write(news);