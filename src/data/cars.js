// data/cars.js
// cars stored in localStorage; default list uses public/assets/*
import carImage1 from "../assets/car_image1.png"; 
import carImage2 from "../assets/car_image2.png"; 
import carImage3 from "../assets/car_image3.png"; 
import carImage4 from "../assets/car_image4.png"; 
const STORAGE_KEY = "rm_cars";

const defaultCars = [
  {
    id: 1,
    title: "BMW X5",
    type: "SUV · 2006",
    price: 3000000,
    city: "Probolinggo",
    seats: "4 Seats",
    fuel: "Hybrid",
    trans: "Semi-Automatic",
    image: carImage1,
  },
  {
    id: 2,
    title: "Toyota Corolla",
    type: "Sedan · 2021",
    price: 1300000,
    city: "Probolinggo",
    seats: "4 Seats",
    fuel: "Diesel",
    trans: "Automatic",
    image: carImage2,
  },
  {
    id: 3,
    title: "Jeep Wrangler",
    type: "SUV · 2023",
    price: 2000000,
    city: "Probolinggo",
    seats: "4 Seats",
    fuel: "Hybrid",
    trans: "Automatic",
    image: carImage3,
  },
  {
    id: 4,
    title: "Mustang GT",
    type: "Coupe · 2020",
    price: 2000000,
    city: "Probolinggo",
    seats: "4 Seats",
    fuel: "Hybrid",
    trans: "Automatic",
    image: carImage4,
  },
];

export function getCars() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCars));
    return defaultCars;
  }
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCars));
    return defaultCars;
  }
}

export function saveCars(cars) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
}

export function addCar(car) {
  const cars = getCars();
  cars.push(car);
  saveCars(cars);
}

export function deleteCar(id) {
  const cars = getCars().filter((c) => c.id !== id);
  saveCars(cars);
}

export function getCarById(id) {
  return getCars().find((c) => c.id === id);
}

export default {
  getCars,
  saveCars,
  addCar,
  deleteCar,
  getCarById,
};
