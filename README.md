# Seat Booking Application

this is a base level seat booking project built on MERN stack with redis locking and queue system its more focused on backend logic and handling concurrency not much on UI side

---

## Tech Stack

Frontend
React (Vite), TypeScript, Tailwind CSS, Zustand, Shadcn UI, Lucide icons

Backend
Node js, Express, TypeScript, Zod for validation, BullMQ for queue handling

Database / Cache
MongoDB (Mongoose) for storing bookings and data
Redis used for locking seats system

Tools
Nodemon, ts-node, concurrently

---

## Features

* interactive seat grid where seats are shown in 2D and user can pick multiple seats
* shows states like booked, available and selecting
* redis locking system so when user clicks book now seats get locked for around 5 min so no clash happens between users
* async processing using BullMQ so heavy tasks like payment or db updates are handled by worker not blocking main request
* frontend polling every few seconds to check status like processing confirmed or failed
* basic error handling added so api errors dont crash everything

---

## How it works (flow kinda)

1. user selects a show or movie
2. then selects seats from grid
3. frontend calls lock(showId) and seats get locked in redis
4. user clicks confirm booking
5. pending booking gets created in mongodb and job goes into queue
6. worker picks job checks lock and process it (like payment simulation)
7. updates final booking status
8. frontend keeps polling and shows result then clears selection

---

## How to run

make sure mongodb and redis is running before starting

### Backend API

start redis using docker or locally

cd server
npm start

### Worker

cd server
npm run start:worker

### Frontend

cd client
npm run dev

---

## Current state

this is just a base project
ui is not that good and can be improved a lot
payment gateway is not added yet only dummy processing is there
flow can also be optimized more

---

## Future improvements

* better UI and UX
* add real payment gateway integration
* websocket instead of polling maybe
* better error handling and retry logic
* seat layout customization

---

## Note

project is mainly to show locking system and async job handling using redis and bullmq not a full production ready app yet

still lot of things can be improved
but core booking and locking flow is working fine
