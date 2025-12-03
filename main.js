//Створення об’єкта
//task 1
const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2020,
  colors: ["red", "blue", "black", "white"]
};
console.log(car);

//task 2
console.log(car.brand, car.model, car.colors[0]);

//Методи об’єкта
//task 1
car.getCarInfo = function() {
  return `Марка: ${this.brand}, Модель: ${this.model}, Рік: ${this.year}`;
};

//task 2
console.log(car.getCarInfo());

//Динамічне звернення до властивостей
//task 1
const student = {
  name: "Іван",
  age: 20,
  grade: "A"
};

//task 2
const propertyName = "grade";

//task 3
console.log(student[propertyName]);

//Фільтрація властивостей
//task 1
const product = {
 name: "Ноутбук",
 price: 1200,
 category: "Electronics",
 stock: 30
};

//task 2
function getProperties(obj) {
  return Object.keys(obj);
}

//task 3
console.log(getProperties(product));