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



// // Question 6: PasswordManager
// namespace Q6 {
//     class PasswordManager {
//         private password: string;

//         constructor(password: string) {
//             this.password = password;
//         }

//         checkPassword(input: string): boolean {
//             return this.password === input;
//         }
//     }

//     const user = new PasswordManager("12345");
//     console.log("Password correct:", user.checkPassword("12345"));
// }


// // Question 7: Product
// namespace Q7 {
//     class Product {
//         private stock: number;

//         constructor(stock: number) {
//             this.stock = stock;
//         }

//         addStock(quantity: number): void {
//             if (quantity > 0) {
//                 this.stock += quantity;
//             } else {
//                 console.log("Invalid quantity");
//             }
//         }

//         sellProduct(quantity: number): void {
//             if (quantity > 0 && quantity <= this.stock) {
//                 this.stock -= quantity;
//                 console.log("Product sold");
//             } else {
//                 console.log("Insufficient stock or invalid quantity");
//             }
//         }

//         displayStock(): void {
//             console.log("Available stock:", this.stock);
//         }
//     }

//     const item = new Product(50);
//     item.addStock(20);
//     item.sellProduct(10);
//     item.displayStock();
// }


// // Question 8: Person
// namespace Q8 {
//     class Person {
//         private age: number;

//         constructor(age: number) {
//             this.age = 1;
//             this.setAge(age);
//         }

//         setAge(age: number): void {
//             if (age >= 1 && age <= 100) {
//                 this.age = age;
//             } else {
//                 console.log("Invalid age");
//             }
//         }

//         getAge(): number {
//             return this.age;
//         }
//     }

//     const person = new Person(25);
//     person.setAge(30);
//     console.log("Age:", person.getAge());
// }


// // Question 9: Animal and Dog
// namespace Q9 {
//     class Animal {
//         constructor(public name: string) {}

//         eat(): void {
//             console.log(this.name, "is eating");
//         }
//     }

//     class Dog extends Animal {
//         bark(): void {
//             console.log(this.name, "is barking");
//         }
//     }

//     const dog = new Dog("Tommy");
//     dog.eat();
//     dog.bark();
// }


// // Question 10: Person and Student
// namespace Q10 {
//     class Person {
//         constructor(
//             public name: string,
//             public age: number
//         ) {}
//     }

//     class Student extends Person {
//         constructor(
//             name: string,
//             age: number,
//             public studentId: number
//         ) {
//             super(name, age);
//         }
//     }

//     const student = new Student("Prajin", 20, 101);
//     console.log(student);
// }


// // Question 11: Vehicle and Car
// namespace Q11 {
//     class Vehicle {
//         constructor(
//             public brand: string,
//             public speed: number
//         ) {}
//     }

//     class Car extends Vehicle {
//         constructor(
//             brand: string,
//             speed: number,
//             public numberOfDoors: number
//         ) {
//             super(brand, speed);
//         }
//     }

//     const car = new Car("Toyota", 120, 4);
//     console.log(car);
// }


// // Question 12: Employee and Manager
// namespace Q12 {
//     class Employee {
//         constructor(
//             public name: string,
//             public salary: number
//         ) {}
//     }

//     class Manager extends Employee {
//         constructor(
//             name: string,
//             salary: number,
//             public department: string
//         ) {
//             super(name, salary);
//         }
//     }

//     const manager = new Manager("John", 50000, "IT");
//     console.log(manager);
// }


// // Question 13: Shape, Circle and Square
// namespace Q13 {
//     class Shape {
//         display(): void {
//             console.log("This is a shape");
//         }
//     }

//     class Circle extends Shape {}
//     class Square extends Shape {}

//     const circle = new Circle();
//     const square = new Square();

//     circle.display();
//     square.display();
// }


// // Question 14: Device, Laptop and Mobile
// namespace Q14 {
//     class Device {
//         turnOn(): void {
//             console.log("Device is turned on");
//         }
//     }

//     class Laptop extends Device {}
//     class Mobile extends Device {}

//     const laptop = new Laptop();
//     const mobile = new Mobile();

//     laptop.turnOn();
//     mobile.turnOn();
// }


// // Question 15: Account
// namespace Q15 {
//     class Account {
//         constructor(public accountHolder: string) {}
//     }

//     class SavingsAccount extends Account {
//         constructor(
//             accountHolder: string,
//             public interestRate: number
//         ) {
//             super(accountHolder);
//         }
//     }

//     class CurrentAccount extends Account {
//         constructor(
//             accountHolder: string,
//             public overdraftLimit: number
//         ) {
//             super(accountHolder);
//         }
//     }

//     const savings = new SavingsAccount("Prajin", 5);
//     const current = new CurrentAccount("John", 10000);

//     console.log(savings);
//     console.log(current);
// }


// // Question 16: Food and Pizza
// namespace Q16 {
//     class Food {
//         constructor(
//             public name: string,
//             public price: number
//         ) {}
//     }

//     class Pizza extends Food {
//         constructor(
//             name: string,
//             price: number,
//             public size: string
//         ) {
//             super(name, price);
//         }
//     }

//     const pizza = new Pizza("Cheese Pizza", 500, "Large");
//     console.log(pizza);
// }



// // Question 17: Animal Sounds
// namespace Q17 {
//     class Animal {
//         makeSound(): void {
//             console.log("Animal makes a sound");
//         }
//     }

//     class Dog extends Animal {
//         override makeSound(): void {
//             console.log("Dog barks: Woof Woof");
//         }
//     }

//     class Cat extends Animal {
//         override makeSound(): void {
//             console.log("Cat meows: Meow Meow");
//         }
//     }

//     new Dog().makeSound();
//     new Cat().makeSound();
// }


// // Question 18: Shape Area
// namespace Q18 {
//     class Shape {
//         calculateArea(): number {
//             return 0;
//         }
//     }

//     class Circle extends Shape {
//         constructor(public radius: number) {
//             super();
//         }

//         override calculateArea(): number {
//             return Math.PI * this.radius ** 2;
//         }
//     }

//     class Rectangle extends Shape {
//         constructor(
//             public length: number,
//             public width: number
//         ) {
//             super();
//         }

//         override calculateArea(): number {
//             return this.length * this.width;
//         }
//     }

//     console.log("Circle Area:", new Circle(5).calculateArea());
//     console.log("Rectangle Area:", new Rectangle(10, 5).calculateArea());
// }


// // Question 19: Vehicle Movement
// namespace Q19 {
//     class Vehicle {
//         move(): void {
//             console.log("Vehicle is moving");
//         }
//     }

//     class Car extends Vehicle {
//         override move(): void {
//             console.log("Car is driving");
//         }
//     }

//     class Bike extends Vehicle {
//         override move(): void {
//             console.log("Bike is riding");
//         }
//     }

//     class Airplane extends Vehicle {
//         override move(): void {
//             console.log("Airplane is flying");
//         }
//     }

//     new Car().move();
//     new Bike().move();
//     new Airplane().move();
// }


// // Question 20: Employee Salary
// namespace Q20 {
//     class Employee {
//         calculateSalary(): number {
//             return 0;
//         }
//     }

//     class FullTimeEmployee extends Employee {
//         constructor(public monthlySalary: number) {
//             super();
//         }

//         override calculateSalary(): number {
//             return this.monthlySalary;
//         }
//     }

//     class PartTimeEmployee extends Employee {
//         constructor(
//             public hoursWorked: number,
//             public hourlyRate: number
//         ) {
//             super();
//         }

//         override calculateSalary(): number {
//             return this.hoursWorked * this.hourlyRate;
//         }
//     }

//     console.log("Full-time:", new FullTimeEmployee(40000).calculateSalary());
//     console.log("Part-time:", new PartTimeEmployee(80, 200).calculateSalary());
// }


// // Question 21: Payment
// namespace Q21 {
//     class Payment {
//         pay(): void {
//             console.log("Making payment");
//         }
//     }

//     class CashPayment extends Payment {
//         override pay(): void {
//             console.log("Paid using cash");
//         }
//     }

//     class CardPayment extends Payment {
//         override pay(): void {
//             console.log("Paid using card");
//         }
//     }

//     class OnlinePayment extends Payment {
//         override pay(): void {
//             console.log("Paid online");
//         }
//     }

//     new CashPayment().pay();
//     new CardPayment().pay();
//     new OnlinePayment().pay();
// }


// // Question 22: Notification
// namespace Q22 {
//     class Notification {
//         send(): void {
//             console.log("Sending notification");
//         }
//     }

//     class EmailNotification extends Notification {
//         override send(): void {
//             console.log("Sending Email");
//         }
//     }

//     class SMSNotification extends Notification {
//         override send(): void {
//             console.log("Sending SMS");
//         }
//     }

//     new EmailNotification().send();
//     new SMSNotification().send();
// }


// // Question 23: Printer
// namespace Q23 {
//     class Printer {
//         print(): void {
//             console.log("Printing document");
//         }
//     }

//     class ColorPrinter extends Printer {
//         override print(): void {
//             console.log("Printing in color");
//         }
//     }

//     class BlackAndWhitePrinter extends Printer {
//         override print(): void {
//             console.log("Printing in black and white");
//         }
//     }

//     new ColorPrinter().print();
//     new BlackAndWhitePrinter().print();
// }


// // Question 24: Instrument
// namespace Q24 {
//     class Instrument {
//         play(): void {
//             console.log("Playing instrument");
//         }
//     }

//     class Guitar extends Instrument {
//         override play(): void {
//             console.log("Playing guitar");
//         }
//     }

//     class Piano extends Instrument {
//         override play(): void {
//             console.log("Playing piano");
//         }
//     }

//     class Drum extends Instrument {
//         override play(): void {
//             console.log("Playing drum");
//         }
//     }

//     new Guitar().play();
//     new Piano().play();
//     new Drum().play();
// }



// // Question 25: Abstract Shape
// namespace Q25 {
//     abstract class Shape {
//         abstract calculateArea(): number;
//     }

//     class Circle extends Shape {
//         constructor(public radius: number) {
//             super();
//         }

//         calculateArea(): number {
//             return Math.PI * this.radius ** 2;
//         }
//     }

//     const circle = new Circle(5);
//     console.log("Circle Area:", circle.calculateArea());
// }


// // Question 26: Abstract Animal
// namespace Q26 {
//     abstract class Animal {
//         abstract makeSound(): void;
//     }

//     class Dog extends Animal {
//         makeSound(): void {
//             console.log("Dog barks");
//         }
//     }

//     class Cat extends Animal {
//         makeSound(): void {
//             console.log("Cat meows");
//         }
//     }

//     new Dog().makeSound();
//     new Cat().makeSound();
// }


// // Question 27: Abstract Vehicle
// namespace Q27 {
//     abstract class Vehicle {
//         abstract start(): void;

//         stop(): void {
//             console.log("Vehicle stopped");
//         }
//     }

//     class Car extends Vehicle {
//         start(): void {
//             console.log("Car started");
//         }
//     }

//     const car = new Car();
//     car.start();
//     car.stop();
// }


// // Question 28: Abstract Employee
// namespace Q28 {
//     abstract class Employee {
//         abstract calculateSalary(): number;
//     }

//     class FullTimeEmployee extends Employee {
//         constructor(public monthlySalary: number) {
//             super();
//         }

//         calculateSalary(): number {
//             return this.monthlySalary;
//         }
//     }

//     class PartTimeEmployee extends Employee {
//         constructor(
//             public hours: number,
//             public rate: number
//         ) {
//             super();
//         }

//         calculateSalary(): number {
//             return this.hours * this.rate;
//         }
//     }

//     console.log(new FullTimeEmployee(40000).calculateSalary());
//     console.log(new PartTimeEmployee(50, 200).calculateSalary());
// }


// // Question 29: Abstract Payment
// namespace Q29 {
//     abstract class Payment {
//         abstract processPayment(amount: number): void;
//     }

//     class CashPayment extends Payment {
//         processPayment(amount: number): void {
//             console.log("Cash payment:", amount);
//         }
//     }

//     class CardPayment extends Payment {
//         processPayment(amount: number): void {
//             console.log("Card payment:", amount);
//         }
//     }

//     new CashPayment().processPayment(1000);
//     new CardPayment().processPayment(2000);
// }


// // Question 30: Abstract Appliance
// namespace Q30 {
//     abstract class Appliance {
//         abstract operate(): void;

//         turnOff(): void {
//             console.log("Appliance turned off");
//         }
//     }

//     class Fan extends Appliance {
//         operate(): void {
//             console.log("Fan is running");
//         }
//     }

//     class WashingMachine extends Appliance {
//         operate(): void {
//             console.log("Washing machine is washing");
//         }
//     }

//     const fan = new Fan();
//     fan.operate();
//     fan.turnOff();

//     const machine = new WashingMachine();
//     machine.operate();
//     machine.turnOff();
// }


// // Question 31: Abstract Account
// namespace Q31 {
//     abstract class Account {
//         abstract calculateInterest(): number;
//     }

//     class SavingsAccount extends Account {
//         constructor(
//             public balance: number,
//             public rate: number
//         ) {
//             super();
//         }

//         calculateInterest(): number {
//             return this.balance * this.rate / 100;
//         }
//     }

//     class FixedDepositAccount extends Account {
//         constructor(
//             public balance: number,
//             public rate: number,
//             public years: number
//         ) {
//             super();
//         }

//         calculateInterest(): number {
//             return this.balance * this.rate * this.years / 100;
//         }
//     }

//     console.log("Savings Interest:", new SavingsAccount(10000, 5).calculateInterest());

//     console.log("Fixed Deposit Interest:",
//         new FixedDepositAccount(10000, 7, 2).calculateInterest());
// }


// // Question 32: Abstract Game
// namespace Q32 {
//     abstract class Game {
//         abstract start(): void;
//     }

//     class FootballGame extends Game {
//         start(): void {
//             console.log("Football game started");
//         }
//     }

//     class CricketGame extends Game {
//         start(): void {
//             console.log("Cricket game started");
//         }
//     }

//     new FootballGame().start();
//     new CricketGame().start();
// }



// // Question 33: StudentDetails Interface
// namespace Q33 {
//     interface StudentDetails {
//         name: string;
//         age: number;
//         address: string;
//     }

//     const student: StudentDetails = {
//         name: "Prajin",
//         age: 20,
//         address: "Kathmandu"
//     };

//     console.log(student);
// }


// // Question 34: EmployeeDetails Interface
// namespace Q34 {
//     interface EmployeeDetails {
//         id: number;
//         name: string;
//         salary: number;
//     }

//     class Employee implements EmployeeDetails {
//         constructor(
//             public id: number,
//             public name: string,
//             public salary: number
//         ) {}
//     }

//     const employee = new Employee(1, "John", 50000);
//     console.log(employee);
// }


// // Question 35: Vehicle Interface
// namespace Q35 {
//     interface Vehicle {
//         brand: string;
//         speed: number;
//         start(): void;
//     }

//     class Car implements Vehicle {
//         constructor(
//             public brand: string,
//             public speed: number
//         ) {}

//         start(): void {
//             console.log(this.brand, "car started");
//         }
//     }

//     const car = new Car("Toyota", 120);
//     car.start();
// }


// // Question 36: Shape Interface
// namespace Q36 {
//     interface Shape {
//         calculateArea(): number;
//     }

//     class Rectangle implements Shape {
//         constructor(
//             public length: number,
//             public width: number
//         ) {}

//         calculateArea(): number {
//             return this.length * this.width;
//         }
//     }

//     const rectangle = new Rectangle(10, 5);
//     console.log("Rectangle Area:", rectangle.calculateArea());
// }


// // Question 37: Payment Interface
// namespace Q37 {
//     interface Payment {
//         pay(amount: number): void;
//     }

//     class CashPayment implements Payment {
//         pay(amount: number): void {
//             console.log("Cash payment:", amount);
//         }
//     }

//     class CardPayment implements Payment {
//         pay(amount: number): void {
//             console.log("Card payment:", amount);
//         }
//     }

//     new CashPayment().pay(1000);
//     new CardPayment().pay(2000);
// }


// // Question 38: Animal Interface
// namespace Q38 {
//     interface Animal {
//         makeSound(): void;
//     }

//     class Dog implements Animal {
//         makeSound(): void {
//             console.log("Dog barks");
//         }
//     }

//     class Cat implements Animal {
//         makeSound(): void {
//             console.log("Cat meows");
//         }
//     }

//     new Dog().makeSound();
//     new Cat().makeSound();
// }


// // Question 39: User Interface
// namespace Q39 {
//     interface User {
//         username: string;
//         email: string;
//         displayDetails(): void;
//     }

//     class Admin implements User {
//         constructor(
//             public username: string,
//             public email: string,
//             public role: string
//         ) {}

//         displayDetails(): void {
//             console.log("Username:", this.username);
//             console.log("Email:", this.email);
//             console.log("Role:", this.role);
//         }
//     }

//     const admin = new Admin(
//         "Prajin",
//         "prajin@example.com",
//         "Administrator"
//     );

//     admin.displayDetails();
// }


// // Question 40: Device Interface
// namespace Q40 {
//     interface Device {
//         brand: string;
//         model: string;
//         turnOn(): void;
//     }

//     class Laptop implements Device {
//         constructor(
//             public brand: string,
//             public model: string
//         ) {}

//         turnOn(): void {
//             console.log(this.brand, this.model, "Laptop turned on");
//         }
//     }

//     class Mobile implements Device {
//         constructor(
//             public brand: string,
//             public model: string
//         ) {}

//         turnOn(): void {
//             console.log(this.brand, this.model, "Mobile turned on");
//         }
//     }

//     const laptop = new Laptop("Dell", "Inspiron");
//     const mobile = new Mobile("Samsung", "Galaxy");

//     laptop.turnOn();
//     mobile.turnOn();
// }
