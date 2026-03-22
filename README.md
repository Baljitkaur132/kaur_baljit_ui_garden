# UI Garden

UI Garden is a reusable React component library built using modern frontend tools and best practices.

## Tech Stack

- React
- TypeScript
- Styled-components
- Storybook
- Jest
- Docker (Multi-stage production build with Nginx)

---

## Installation

Clone the repository and install dependencies:

npm install

---

## Run Development Server

npm start

App runs at:
http://localhost:3000

---

## Run Storybook

npm run storybook

Storybook runs at:
http://localhost:6006

---

## Run Tests

npm test

---

## Production Build

npm run build

---

## Docker Production Deployment

Build Docker image:

docker build -t kaur_baljit_ui_garden .

Run container:

docker run -d -p 8083:80 --name kaur_baljit_coding_assignment12 kaur_baljit_ui_garden

Open in browser:

http://127.0.0.1:8083

(Note: On Windows with WSL2, 127.0.0.1 works better than localhost.)

---

## Author

Baljit Kaur

## npm run storybook

## http://localhost:6006

## npm test

## Build Docker image:

## docker build -t kaur_baljit_coding_assignment12 .

## docker run -p 8083:80 --name kaur_baljit_coding_assignment12 kaur_baljit_coding_assignment12

## http://localhost:8083

## docker stop kaur_baljit_coding_assignment12

## docker rm kaur_baljit_coding_assignment12

## npm test -- --watchAll=false

## npm install

npm test -- --watchAll=false
npm run storybook
docker build -t kaur_baljit_coding_assignment12 .
docker run -p 8083:80 kaur_baljit_coding_assignment12 ##

http://localhost:6006
http://localhost:8083
