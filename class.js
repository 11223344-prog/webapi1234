"use strict";
// class Student2{
//     private name: string;
//     private age: number;
//     constructor(name: string, age: number) {
//         this.age = age;
//         this.name = name;
//     }
//     public displayDetails(): void{
//         console.log("Students name:" + this.name);
//         console.log("Students age:" + this.age);
//     }
// }
// const suii = new Student2("Prajin", 21);
// suii.displayDetails();
// class BankAccount {
//   private balance: number;
//   constructor(balance: number) {
//     this.balance = balance;
//   }
//   deposit(amount: number): void {
//     if (amount > 0) {
//       this.balance += amount;
//       console.log("Deposited:", amount);
//     } else {
//       console.log("Deposit amount can't be negative");
//     }
//   }
//   withdraw(amount: number): void {
//     if (amount <= 0) {
//       console.log("Withdrawal amount must be positive");
//     } else if (amount > this.balance) {
//       console.log("Insufficient balance");
//     } else {
//       this.balance -= amount;
//       console.log("You withdrew:", amount);
//     }
//   }
//   displayBalance(): void {
//     console.log("Your final balance:", this.balance);
//   }
// }
// const hello = new BankAccount(1000);
// hello.deposit(1000);
// hello.withdraw(200);
// hello.displayBalance();
// class Employee {
//   private name: string;
//   private salary: number;
//   constructor(name: string, salary: number) {
//     this.name = name;
//     this.salary = salary;
//   }
//   public setSalary(salary: number): void {
//     if (salary > 0) {
//       this.salary = salary;
//       console.log("Salary updated successfully");
//     } else {
//       console.log("Invalid salary");
//     }
//   }
//   public getSalary(): number {
//     return this.salary;
//   }
//   public getName(): string {
//     return this.name;
//   }
// }
// const hello = new Employee("Prajin", 1000000);
// hello.setSalary(100000000);
// console.log("Employee name:", hello.getName());
// console.log("Employee Salary:", hello.getSalary());
// class Mobile{
//     private price: number;
//     constructor(price: number) {
//         this.price = price;
//     }
//     public setSalary(price: number): void {
//     if (price > 0) {
//       console.log("Price updated successfully");
//       this.price= price;
//     } else {
//       console.log("Invalid price");
//     }
//     }
//     public getPrice(): number{
//         return this.price;
//     }
// }
// const suii = new Mobile(30000);
// suii.setSalary(70000);
// console.log("Price is:", suii.getPrice());
// class Rectangle {
//   private length: number;
//   private breadth: number;
//   constructor(length: number, breadth: number) {
//     this.length = length;
//     this.breadth = breadth;
//   }
//   setDimensions(length: number, breadth: number): void {
//     if (length > 0 && breadth > 0) {
//       this.length = length;
//       this.breadth = breadth;
//       console.log("Dimensions updated successfully");
//     } else {
//       console.log("Invalid dimensions");
//     }
//   }
//   dimensions(): void {
//     console.log("Length:", this.length);
//     console.log("Breadth:", this.breadth);
//   }
//   area(): number {
//     return this.length * this.breadth;
//   }
// }
// const yo = new Rectangle(10, 4);
// yo.dimensions();
// console.log("Area:", yo.area());
// yo.setDimensions(20, 5);
// yo.dimensions();
// console.log("Area:", yo.area());
// Question 6: PasswordManager
var Q6;
(function (Q6) {
    class PasswordManager {
        password;
        constructor(password) {
            this.password = password;
        }
        checkPassword(input) {
            return this.password === input;
        }
    }
    const user = new PasswordManager("12345");
    console.log("Password correct:", user.checkPassword("12345"));
})(Q6 || (Q6 = {}));
// Question 7: Product
var Q7;
(function (Q7) {
    class Product {
        stock;
        constructor(stock) {
            this.stock = stock;
        }
        addStock(quantity) {
            if (quantity > 0) {
                this.stock += quantity;
            }
            else {
                console.log("Invalid quantity");
            }
        }
        sellProduct(quantity) {
            if (quantity > 0 && quantity <= this.stock) {
                this.stock -= quantity;
                console.log("Product sold");
            }
            else {
                console.log("Insufficient stock or invalid quantity");
            }
        }
        displayStock() {
            console.log("Available stock:", this.stock);
        }
    }
    const item = new Product(50);
    item.addStock(20);
    item.sellProduct(10);
    item.displayStock();
})(Q7 || (Q7 = {}));
// Question 8: Person
var Q8;
(function (Q8) {
    class Person {
        age;
        constructor(age) {
            this.age = 1;
            this.setAge(age);
        }
        setAge(age) {
            if (age >= 1 && age <= 100) {
                this.age = age;
            }
            else {
                console.log("Invalid age");
            }
        }
        getAge() {
            return this.age;
        }
    }
    const person = new Person(25);
    person.setAge(30);
    console.log("Age:", person.getAge());
})(Q8 || (Q8 = {}));
// Question 9: Animal and Dog
var Q9;
(function (Q9) {
    class Animal {
        name;
        constructor(name) {
            this.name = name;
        }
        eat() {
            console.log(this.name, "is eating");
        }
    }
    class Dog extends Animal {
        bark() {
            console.log(this.name, "is barking");
        }
    }
    const dog = new Dog("Tommy");
    dog.eat();
    dog.bark();
})(Q9 || (Q9 = {}));
// Question 10: Person and Student
var Q10;
(function (Q10) {
    class Person {
        name;
        age;
        constructor(name, age) {
            this.name = name;
            this.age = age;
        }
    }
    class Student extends Person {
        studentId;
        constructor(name, age, studentId) {
            super(name, age);
            this.studentId = studentId;
        }
    }
    const student = new Student("Prajin", 20, 101);
    console.log(student);
})(Q10 || (Q10 = {}));
// Question 11: Vehicle and Car
var Q11;
(function (Q11) {
    class Vehicle {
        brand;
        speed;
        constructor(brand, speed) {
            this.brand = brand;
            this.speed = speed;
        }
    }
    class Car extends Vehicle {
        numberOfDoors;
        constructor(brand, speed, numberOfDoors) {
            super(brand, speed);
            this.numberOfDoors = numberOfDoors;
        }
    }
    const car = new Car("Toyota", 120, 4);
    console.log(car);
})(Q11 || (Q11 = {}));
// Question 12: Employee and Manager
var Q12;
(function (Q12) {
    class Employee {
        name;
        salary;
        constructor(name, salary) {
            this.name = name;
            this.salary = salary;
        }
    }
    class Manager extends Employee {
        department;
        constructor(name, salary, department) {
            super(name, salary);
            this.department = department;
        }
    }
    const manager = new Manager("John", 50000, "IT");
    console.log(manager);
})(Q12 || (Q12 = {}));
// Question 13: Shape, Circle and Square
var Q13;
(function (Q13) {
    class Shape {
        display() {
            console.log("This is a shape");
        }
    }
    class Circle extends Shape {
    }
    class Square extends Shape {
    }
    const circle = new Circle();
    const square = new Square();
    circle.display();
    square.display();
})(Q13 || (Q13 = {}));
// Question 14: Device, Laptop and Mobile
var Q14;
(function (Q14) {
    class Device {
        turnOn() {
            console.log("Device is turned on");
        }
    }
    class Laptop extends Device {
    }
    class Mobile extends Device {
    }
    const laptop = new Laptop();
    const mobile = new Mobile();
    laptop.turnOn();
    mobile.turnOn();
})(Q14 || (Q14 = {}));
// Question 15: Account
var Q15;
(function (Q15) {
    class Account {
        accountHolder;
        constructor(accountHolder) {
            this.accountHolder = accountHolder;
        }
    }
    class SavingsAccount extends Account {
        interestRate;
        constructor(accountHolder, interestRate) {
            super(accountHolder);
            this.interestRate = interestRate;
        }
    }
    class CurrentAccount extends Account {
        overdraftLimit;
        constructor(accountHolder, overdraftLimit) {
            super(accountHolder);
            this.overdraftLimit = overdraftLimit;
        }
    }
    const savings = new SavingsAccount("Prajin", 5);
    const current = new CurrentAccount("John", 10000);
    console.log(savings);
    console.log(current);
})(Q15 || (Q15 = {}));
// Question 16: Food and Pizza
var Q16;
(function (Q16) {
    class Food {
        name;
        price;
        constructor(name, price) {
            this.name = name;
            this.price = price;
        }
    }
    class Pizza extends Food {
        size;
        constructor(name, price, size) {
            super(name, price);
            this.size = size;
        }
    }
    const pizza = new Pizza("Cheese Pizza", 500, "Large");
    console.log(pizza);
})(Q16 || (Q16 = {}));
// Question 17: Animal Sounds
var Q17;
(function (Q17) {
    class Animal {
        makeSound() {
            console.log("Animal makes a sound");
        }
    }
    class Dog extends Animal {
        makeSound() {
            console.log("Dog barks: Woof Woof");
        }
    }
    class Cat extends Animal {
        makeSound() {
            console.log("Cat meows: Meow Meow");
        }
    }
    new Dog().makeSound();
    new Cat().makeSound();
})(Q17 || (Q17 = {}));
// Question 18: Shape Area
var Q18;
(function (Q18) {
    class Shape {
        calculateArea() {
            return 0;
        }
    }
    class Circle extends Shape {
        radius;
        constructor(radius) {
            super();
            this.radius = radius;
        }
        calculateArea() {
            return Math.PI * this.radius ** 2;
        }
    }
    class Rectangle extends Shape {
        length;
        width;
        constructor(length, width) {
            super();
            this.length = length;
            this.width = width;
        }
        calculateArea() {
            return this.length * this.width;
        }
    }
    console.log("Circle Area:", new Circle(5).calculateArea());
    console.log("Rectangle Area:", new Rectangle(10, 5).calculateArea());
})(Q18 || (Q18 = {}));
// Question 19: Vehicle Movement
var Q19;
(function (Q19) {
    class Vehicle {
        move() {
            console.log("Vehicle is moving");
        }
    }
    class Car extends Vehicle {
        move() {
            console.log("Car is driving");
        }
    }
    class Bike extends Vehicle {
        move() {
            console.log("Bike is riding");
        }
    }
    class Airplane extends Vehicle {
        move() {
            console.log("Airplane is flying");
        }
    }
    new Car().move();
    new Bike().move();
    new Airplane().move();
})(Q19 || (Q19 = {}));
// Question 20: Employee Salary
var Q20;
(function (Q20) {
    class Employee {
        calculateSalary() {
            return 0;
        }
    }
    class FullTimeEmployee extends Employee {
        monthlySalary;
        constructor(monthlySalary) {
            super();
            this.monthlySalary = monthlySalary;
        }
        calculateSalary() {
            return this.monthlySalary;
        }
    }
    class PartTimeEmployee extends Employee {
        hoursWorked;
        hourlyRate;
        constructor(hoursWorked, hourlyRate) {
            super();
            this.hoursWorked = hoursWorked;
            this.hourlyRate = hourlyRate;
        }
        calculateSalary() {
            return this.hoursWorked * this.hourlyRate;
        }
    }
    console.log("Full-time:", new FullTimeEmployee(40000).calculateSalary());
    console.log("Part-time:", new PartTimeEmployee(80, 200).calculateSalary());
})(Q20 || (Q20 = {}));
// Question 21: Payment
var Q21;
(function (Q21) {
    class Payment {
        pay() {
            console.log("Making payment");
        }
    }
    class CashPayment extends Payment {
        pay() {
            console.log("Paid using cash");
        }
    }
    class CardPayment extends Payment {
        pay() {
            console.log("Paid using card");
        }
    }
    class OnlinePayment extends Payment {
        pay() {
            console.log("Paid online");
        }
    }
    new CashPayment().pay();
    new CardPayment().pay();
    new OnlinePayment().pay();
})(Q21 || (Q21 = {}));
// Question 22: Notification
var Q22;
(function (Q22) {
    class Notification {
        send() {
            console.log("Sending notification");
        }
    }
    class EmailNotification extends Notification {
        send() {
            console.log("Sending Email");
        }
    }
    class SMSNotification extends Notification {
        send() {
            console.log("Sending SMS");
        }
    }
    new EmailNotification().send();
    new SMSNotification().send();
})(Q22 || (Q22 = {}));
// Question 23: Printer
var Q23;
(function (Q23) {
    class Printer {
        print() {
            console.log("Printing document");
        }
    }
    class ColorPrinter extends Printer {
        print() {
            console.log("Printing in color");
        }
    }
    class BlackAndWhitePrinter extends Printer {
        print() {
            console.log("Printing in black and white");
        }
    }
    new ColorPrinter().print();
    new BlackAndWhitePrinter().print();
})(Q23 || (Q23 = {}));
// Question 24: Instrument
var Q24;
(function (Q24) {
    class Instrument {
        play() {
            console.log("Playing instrument");
        }
    }
    class Guitar extends Instrument {
        play() {
            console.log("Playing guitar");
        }
    }
    class Piano extends Instrument {
        play() {
            console.log("Playing piano");
        }
    }
    class Drum extends Instrument {
        play() {
            console.log("Playing drum");
        }
    }
    new Guitar().play();
    new Piano().play();
    new Drum().play();
})(Q24 || (Q24 = {}));
// Question 25: Abstract Shape
var Q25;
(function (Q25) {
    class Shape {
    }
    class Circle extends Shape {
        radius;
        constructor(radius) {
            super();
            this.radius = radius;
        }
        calculateArea() {
            return Math.PI * this.radius ** 2;
        }
    }
    const circle = new Circle(5);
    console.log("Circle Area:", circle.calculateArea());
})(Q25 || (Q25 = {}));
// Question 26: Abstract Animal
var Q26;
(function (Q26) {
    class Animal {
    }
    class Dog extends Animal {
        makeSound() {
            console.log("Dog barks");
        }
    }
    class Cat extends Animal {
        makeSound() {
            console.log("Cat meows");
        }
    }
    new Dog().makeSound();
    new Cat().makeSound();
})(Q26 || (Q26 = {}));
// Question 27: Abstract Vehicle
var Q27;
(function (Q27) {
    class Vehicle {
        stop() {
            console.log("Vehicle stopped");
        }
    }
    class Car extends Vehicle {
        start() {
            console.log("Car started");
        }
    }
    const car = new Car();
    car.start();
    car.stop();
})(Q27 || (Q27 = {}));
// Question 28: Abstract Employee
var Q28;
(function (Q28) {
    class Employee {
    }
    class FullTimeEmployee extends Employee {
        monthlySalary;
        constructor(monthlySalary) {
            super();
            this.monthlySalary = monthlySalary;
        }
        calculateSalary() {
            return this.monthlySalary;
        }
    }
    class PartTimeEmployee extends Employee {
        hours;
        rate;
        constructor(hours, rate) {
            super();
            this.hours = hours;
            this.rate = rate;
        }
        calculateSalary() {
            return this.hours * this.rate;
        }
    }
    console.log(new FullTimeEmployee(40000).calculateSalary());
    console.log(new PartTimeEmployee(50, 200).calculateSalary());
})(Q28 || (Q28 = {}));
// Question 29: Abstract Payment
var Q29;
(function (Q29) {
    class Payment {
    }
    class CashPayment extends Payment {
        processPayment(amount) {
            console.log("Cash payment:", amount);
        }
    }
    class CardPayment extends Payment {
        processPayment(amount) {
            console.log("Card payment:", amount);
        }
    }
    new CashPayment().processPayment(1000);
    new CardPayment().processPayment(2000);
})(Q29 || (Q29 = {}));
// Question 30: Abstract Appliance
var Q30;
(function (Q30) {
    class Appliance {
        turnOff() {
            console.log("Appliance turned off");
        }
    }
    class Fan extends Appliance {
        operate() {
            console.log("Fan is running");
        }
    }
    class WashingMachine extends Appliance {
        operate() {
            console.log("Washing machine is washing");
        }
    }
    const fan = new Fan();
    fan.operate();
    fan.turnOff();
    const machine = new WashingMachine();
    machine.operate();
    machine.turnOff();
})(Q30 || (Q30 = {}));
// Question 31: Abstract Account
var Q31;
(function (Q31) {
    class Account {
    }
    class SavingsAccount extends Account {
        balance;
        rate;
        constructor(balance, rate) {
            super();
            this.balance = balance;
            this.rate = rate;
        }
        calculateInterest() {
            return this.balance * this.rate / 100;
        }
    }
    class FixedDepositAccount extends Account {
        balance;
        rate;
        years;
        constructor(balance, rate, years) {
            super();
            this.balance = balance;
            this.rate = rate;
            this.years = years;
        }
        calculateInterest() {
            return this.balance * this.rate * this.years / 100;
        }
    }
    console.log("Savings Interest:", new SavingsAccount(10000, 5).calculateInterest());
    console.log("Fixed Deposit Interest:", new FixedDepositAccount(10000, 7, 2).calculateInterest());
})(Q31 || (Q31 = {}));
// Question 32: Abstract Game
var Q32;
(function (Q32) {
    class Game {
    }
    class FootballGame extends Game {
        start() {
            console.log("Football game started");
        }
    }
    class CricketGame extends Game {
        start() {
            console.log("Cricket game started");
        }
    }
    new FootballGame().start();
    new CricketGame().start();
})(Q32 || (Q32 = {}));
// Question 33: StudentDetails Interface
var Q33;
(function (Q33) {
    const student = {
        name: "Prajin",
        age: 20,
        address: "Kathmandu"
    };
    console.log(student);
})(Q33 || (Q33 = {}));
// Question 34: EmployeeDetails Interface
var Q34;
(function (Q34) {
    class Employee {
        id;
        name;
        salary;
        constructor(id, name, salary) {
            this.id = id;
            this.name = name;
            this.salary = salary;
        }
    }
    const employee = new Employee(1, "John", 50000);
    console.log(employee);
})(Q34 || (Q34 = {}));
// Question 35: Vehicle Interface
var Q35;
(function (Q35) {
    class Car {
        brand;
        speed;
        constructor(brand, speed) {
            this.brand = brand;
            this.speed = speed;
        }
        start() {
            console.log(this.brand, "car started");
        }
    }
    const car = new Car("Toyota", 120);
    car.start();
})(Q35 || (Q35 = {}));
// Question 36: Shape Interface
var Q36;
(function (Q36) {
    class Rectangle {
        length;
        width;
        constructor(length, width) {
            this.length = length;
            this.width = width;
        }
        calculateArea() {
            return this.length * this.width;
        }
    }
    const rectangle = new Rectangle(10, 5);
    console.log("Rectangle Area:", rectangle.calculateArea());
})(Q36 || (Q36 = {}));
// Question 37: Payment Interface
var Q37;
(function (Q37) {
    class CashPayment {
        pay(amount) {
            console.log("Cash payment:", amount);
        }
    }
    class CardPayment {
        pay(amount) {
            console.log("Card payment:", amount);
        }
    }
    new CashPayment().pay(1000);
    new CardPayment().pay(2000);
})(Q37 || (Q37 = {}));
// Question 38: Animal Interface
var Q38;
(function (Q38) {
    class Dog {
        makeSound() {
            console.log("Dog barks");
        }
    }
    class Cat {
        makeSound() {
            console.log("Cat meows");
        }
    }
    new Dog().makeSound();
    new Cat().makeSound();
})(Q38 || (Q38 = {}));
// Question 39: User Interface
var Q39;
(function (Q39) {
    class Admin {
        username;
        email;
        role;
        constructor(username, email, role) {
            this.username = username;
            this.email = email;
            this.role = role;
        }
        displayDetails() {
            console.log("Username:", this.username);
            console.log("Email:", this.email);
            console.log("Role:", this.role);
        }
    }
    const admin = new Admin("Prajin", "prajin@example.com", "Administrator");
    admin.displayDetails();
})(Q39 || (Q39 = {}));
// Question 40: Device Interface
var Q40;
(function (Q40) {
    class Laptop {
        brand;
        model;
        constructor(brand, model) {
            this.brand = brand;
            this.model = model;
        }
        turnOn() {
            console.log(this.brand, this.model, "Laptop turned on");
        }
    }
    class Mobile {
        brand;
        model;
        constructor(brand, model) {
            this.brand = brand;
            this.model = model;
        }
        turnOn() {
            console.log(this.brand, this.model, "Mobile turned on");
        }
    }
    const laptop = new Laptop("Dell", "Inspiron");
    const mobile = new Mobile("Samsung", "Galaxy");
    laptop.turnOn();
    mobile.turnOn();
})(Q40 || (Q40 = {}));
