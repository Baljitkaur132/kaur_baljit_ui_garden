# UI Component Library (Assignment 13)

## Description

This project is a reusable React component library built with TypeScript, Storybook, and Styled Components. It includes testing, linting, and CI/CD integration.

---

## Tech Stack

* React
* TypeScript
* Styled-components
* Storybook
* Jest & Testing Library
* ESLint & Prettier
* Husky (pre-commit hooks)
* GitHub Actions (CI/CD)
* Docker (production deployment)

---

## Installation

npm install

---

## Run App (Development)

npm start
http://localhost:3000

---

## Run Storybook

npm run storybook
http://localhost:6006

---

## Run Tests

npm test

---

## Production Build

npm run build

---

## Docker Deployment (Assignment Requirement)

### Build Image

docker build -t kaur_baljit_coding_assignment13 .

### Run Container

docker run -p 8018:80 --name kaur_baljit_coding_assignment13 kaur_baljit_coding_assignment13

### Open App

http://localhost:8018

---

## Code Quality

* Husky runs pre-commit checks (Prettier, ESLint, Tests)
* GitHub Actions runs CI pipeline on every push

---

## Author

Baljit Kaur

npm test -- --watchAll=false

npm run lint
npm run lint -- --fix


npm run build
docker rm -f kaur_baljit_coding_assignment13
docker run -p 8018:80 --name kaur_baljit_coding_assignment13 kaur_baljit_coding_assignment13

git add .

