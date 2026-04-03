Tech Stack
Frontend uses React (Vite), TypeScript, Tailwind CSS, Zustand, Shadcn UI and Lucide icons
Backend is Node js with Express and TypeScript also using Zod for validation and BullMQ for queues
Database side MongoDB with Mongoose for storing data and Redis for a locking system
Tools like Nodemon, ts-node and concurrently are also used

Key Features and how it works
There is a interactive seat grid which shows seats in 2D form user can select multiple seats easily it also shows which seats are booked available or currently being selected

Redis locking system is used so when user clicks book now those seats get locked for like 5 mins so no other user can take same seats at same time this helps in handling concurrency

Async job processing is done using BullMQ so instead of making user wait for long operations like payment or db update everything goes into queue and worker handles it separately makes system more scalable

Frontend keeps polling backend every few seconds to check booking status like processing confirmed or failed so user gets quick feedback

Error handling is also added using handleError service so api errors or validation issues are shown properly not breaking app

Application Flow
User first selects movie or show then picks seats from grid
Then locking happens frontend calls lock(showId) and seats get temporarily stored in Redis
After that user confirms booking which creates pending booking in MongoDB and pushes job into BullMQ
Worker picks job checks Redis lock then simulates processing like payment and updates final status
Frontend keeps polling every 3 sec and once status updates it shows success or failure and clears selection

How to Start
You need to run 3 processes and also make sure MongoDB and Redis are running

Backend API server
Start redis image on docker 
cd server
npm start

Worker processor
cd server
npm run start:worker

Frontend client
cd client
npm run dev

Now app is ready and working properly with seat booking and locking system everything running fine


this is an base project ui is not upto mark and flow also need payment gateway 
