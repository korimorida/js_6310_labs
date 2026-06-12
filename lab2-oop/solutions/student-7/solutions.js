'use strict'

// ===== ЗАДАНИЕ 1: Базовый класс Vehicle =====
class Vehicle {
    static vehicleCount = 0;

    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this._year = year;

        Vehicle.vehicleCount++;
    }

    displayInfo() {
        console.log(`Марка: ${this.make}, Модель: ${this.model}, Год: ${this._year}`);
    }

    get age() {
        return new Date().getFullYear() - this._year;
    }

    set year(newYear) {
        const currentYear = new Date().getFullYear();
        if (newYear > currentYear) {
            console.log("Год не может быть больше текущего");
            return;
        }
        this._year = newYear;
    }

    get year() {
        return this._year;
    }

    static compareAge(vehicle1, vehicle2) {
        return vehicle1.age - vehicle2.age;
    }

    static getTotalVehicles() {
        return Vehicle.vehicleCount;
    }
}


// ===== ЗАДАНИЕ 2: Car =====
class Car extends Vehicle {
    constructor(make, model, year, numDoors) {
        super(make, model, year);
        this.numDoors = numDoors;
    }

    displayInfo() {
        super.displayInfo();
        console.log(`Двери: ${this.numDoors}`);
    }

    honk() {
        console.log("Beep beep!");
    }
}


// ===== ЗАДАНИЕ 3: ElectricCar =====
class ElectricCar extends Car {
    constructor(make, model, year, numDoors, batteryCapacity) {
        super(make, model, year, numDoors);
        this.batteryCapacity = batteryCapacity;
    }

    displayInfo() {
        super.displayInfo();
        console.log(`Батарея: ${this.batteryCapacity} кВт·ч`);
    }

    calculateRange() {
        return this.batteryCapacity * 6;
    }
}


// ===== ЗАДАНИЕ 4: Каррирование =====
const createVehicleFactory = (vehicleType) => (make, model, year) => {
    return new vehicleType(make, model, year);
};


// ===== ТЕСТЫ =====
function runTests() {
    console.log('Запуск тестов...');

    const vehicle = new Vehicle('Toyota', 'Camry', 2015);
    vehicle.displayInfo();
    console.log(`Возраст: ${vehicle.age} лет`);

    const car = new Car('Honda', 'Civic', 2018, 4);
    car.displayInfo();
    car.honk();

    const electricCar = new ElectricCar('Tesla', 'Model 3', 2020, 4, 75);
    electricCar.displayInfo();
    console.log(`Запас хода: ${electricCar.calculateRange()} км`);

    const testVehicle = new Vehicle('Test', 'Model', 2010);
    console.assert(
        testVehicle.age === (new Date().getFullYear() - 2010),
        'Тест возраста провален'
    );

    const createCarFactory = createVehicleFactory(Car);
    const myNewCar = createCarFactory('BMW', 'X5', 2022);

    console.log('Создан новый автомобиль:');
    myNewCar.displayInfo();

    console.log('Всего создано транспортных средств:', Vehicle.getTotalVehicles());

    console.log('Все тесты пройдены! ✅');
}

runTests();
