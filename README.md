# https://reactiontimecs260.click/
# https://simon.reactiontimecs260.click/

# Specification Deliverable
## Elevator Pitch
### The primal urge each of has calls to compete and to dominate. Test the skills you have by measuring your reaciton time vs others in a unique simulator. You will have 60 seconds to push the randomly appearing button as many times as possible. You will be able to compete and create your very own login with authentication to be able to post your score on the global leaderboard. You will recieve real time updates about when your score is beaten and you will be able to reclaim your postion and the top. 
# Uses of Tech
## HTML 
### [x]To build the structure you must use html to create the home page and login pages. The basic frame work is made with this.
## CSS 
### [x] To create the styling and design we will be using this to make this. This essential for designs. I intend to make sure the design is appealing to the eyes and use the designing skills i have learned.
## React
### [x]To be able to interact with the web page we must be use this. You will be able to click links and navigate the page. I plan to make it so you click and return to any page at any time as well as return easily
## Web Service
### [x]To be able to authenticate the user and connect with the leaderboards and scores I will use the Supabase API spefically that can list and update the scores.
## DB
### [x] To make a leader board this is necessary. It will store scores and be able to make leaderboard accurate using the Supabase API spefically.
## Web Socket
### [x]To have realtime updates we must have this. We can see when someone passes you on the leader board and react in turn by using the Supabase API spefically.
## Prototype
![Image](ImageCS260.png)

# Html Deliverable
- [X] **HTML pages** - Four different pages. One for each view. `index.html` (Login), `play.html`, `scores.html`, and `about.html`.
- [X] **Proper HTML element usage** - To build the structure you must use html to create the home page and login pages.
- [X] **Links** - I have created the frame work so when make the links it will work
- [X] **Text** - I have added a bit of text to index to make sure that it works
- [X] **3rd party API placeholder** - I have the places that i can put this created
- [X] **Images** - Added a placeholder into index
- [X] **Login placeholder** - I have made the login placeholder for when I make it 
- [X] **DB data placeholder** - Created a placeholder
- [X] **WebSocket placeholder** - Created a placeholder
# 🚀 CSS deliverable

- [x] **Header, footer, and main content body** - I finally made it so the index.css had everything i wanted and looked the way i wanted 
- [x] **Navigation elements** - I made the Nav bar disticnt and center with each of the links underlined so it works 
- [x] **Responsive to window resizing** - Bootstrap and `display:flex' did most the work here. I'm really happy with the game rendering.
- [x] **Application elements** - I used a lot of `display:flex` to get things to align correctly.
- [x] **Application text content** - I made it so the font was Bungee because it fit the mood that i was going for with the intense challenge
- [x] **Application images** - I centered and widened the image but left the place holder as is 

# React part1

- [x] Bundled the application using Vite
- [x] Converted startup HTML/CSS into React functional components
- [x] Created separate components for Login, Play, Scores, and About
- [x] Added React Router using BrowserRouter, Routes, Route, and NavLink
- [x] Added my name to the application
- [x] Added a link to my GitHub repository
- [x] Deployed the startup React application to production

# Startup React P2: Reactivity Deliverable

## Overview

For this phase, I added the action interactive game to the Reaction Time application. You can enter a username, play a 60-second game, and save their scores to a leaderboard.

## Multiple React Components (70%)

- **App:** Manages shared user and leaderboard state and passes values and functions through React component props.
- **Login:** Allows players to enter a username, log in, and log out.
- **Play:** Implements a 60-second game with a countdown timer, moving clickable targets, and a score counter.
- **Scores:** Displays leaderboard entries, ranked from highest to lowest score.
- **About:** Explains the application and how to play.

## React Hooks (30%)

**useState**
- Stores the logged-in username.
- Tracks the player's current score.
- Tracks the countdown timer.
- Controls whether the game is ready, playing, or finished.
- Stores the moving target's position.
- Stores and displays leaderboard data.

**useEffect**
- Saves the username to localStorage when it changes.
- Saves leaderboard data when scores change.
- Runs and cleans up the game's countdown interval.
- Detects when the timer reaches zero and saves the final score.

## Reactive Functionality

- Components change their rendered content based on React state.
- Buttons respond to user interaction.
- Every successful target click increases the score.
- The target moves to a random position after each click.
- The countdown updates automatically.
- Scores are saved when the game finishes.
- Players can start a new game without refreshing the page.
- Leaderboard entries are sorted by score.

## Mocked Functionality

Backend functionality is mocked using browser localStorage.

- Usernames persist in the browser.
- Leaderboard scores persist after refreshing.
- Login does not yet provide secure authentication.
- No passwords are stored.
- Scores are currently local to each browser, not shared globally.
- Backend authentication, database storage, and WebSocket updates will be added in future deliverables.

## Technologies Used

- React
- React Router
- React Hooks
- JavaScript
- HTML and CSS
- Bootstrap
- Vite
- Browser localStorage

## Deployment

The application is built with Vite and deployed to my AWS production server using `deployReact.sh`.

# Startup Service Deliverable

## Overview

For this deliverable, I converted my Reaction Time game into a web application that uses a backend service. I added user authentication, a shared leaderboard, and communication between my React frontend and Node.js backend.

My application allows users to create accounts, log in, play a 60-second reaction time game, and compare their scores with other players.

## 1. Node.js and Express (10%)

I created a backend service using Node.js and Express.

- Created a `service` directory.
- Created `service/index.js` for the backend.
- Configured the backend to run on port 4000.
- Used Express to handle HTTP requests and responses.

## 2. Express Static Middleware (10%)

I configured Express to serve my React frontend using static middleware.

- Used `express.static('public')` to serve the compiled React files.
- Used Vite to build the frontend.
- Configured the backend to support React Router.
- Deployed the frontend and backend together on my AWS server.

## 3. Third-Party API (10%)

I added a third-party API to my About page.

- Used the public GitHub API.
- Called the API using JavaScript `fetch`.
- Retrieved information about my GitHub startup repository.
- Displayed repository information, including the repository name, stars, and forks.

API used: https://api.github.com/repos/perdue-d/startup

## 4. Backend Service Endpoints (20%)

I created backend endpoints to handle authentication and leaderboard functionality.

| Endpoint | Purpose |
|---|---|
| `POST /api/auth/create` | Creates a new account |
| `POST /api/auth/login` | Logs in an existing user |
| `DELETE /api/auth/logout` | Logs out the current user |
| `GET /api/auth/me` | Returns the authenticated user |
| `GET /api/scores` | Retrieves leaderboard scores |
| `POST /api/score` | Saves a player's score |

The backend stores user information and leaderboard scores in server memory.

## 5. Frontend Calls Backend (20%)

I connected my React frontend to the Express backend using `fetch`.

- The login page communicates with the authentication endpoints.
- The game sends completed scores to the backend.
- The leaderboard retrieves scores from the server.
- The application checks whether a user is authenticated.
- The frontend processes JSON responses from the backend.

This replaces the previous version, which used browser localStorage to store usernames and scores.

## 6. User Authentication (25%)

I implemented registration, login, and logout.

**Registration**
- Users create an account with a username and password.
- The backend checks whether the username already exists.
- New accounts receive authentication tokens.

**Login**
- Users log in using their username and password.
- The backend validates the credentials.
- Authentication tokens are stored in HTTP-only cookies.

**Logout**
- Users can log out of their accounts.
- The backend invalidates the authentication token and clears the cookie.

**Protected Endpoints**
- `GET /api/auth/me` requires authentication.
- `POST /api/score` requires authentication.
- Unauthorized requests receive an HTTP 401 response.

## 7. BCrypt Password Hashing (5%)

I used the `bcryptjs` library to protect user passwords.

- Passwords are hashed before being stored.
- Plaintext passwords are not stored in the backend.
- Login uses BCrypt to compare the entered password with the stored hash.

## Reaction Time Game Improvements

I improved the gameplay by making the button move to a random position every time it is clicked.

- The game lasts 60 seconds.
- Each successful click increases the score by one.
- The target moves to a new random position after each click.
- React state manages the score, timer, and button position.
- The button uses absolute positioning inside the game area.
- When the timer ends, the final score is submitted to the backend.
- The leaderboard displays scores from the server.

## Deployment

I deployed my application using AWS EC2, Node.js, PM2, and Caddy.

- Used an Ubuntu EC2 server to host the application.
- Configured the backend to run on port 4000.
- Used PM2 to manage the Node.js process.
- Used Caddy to forward HTTPS requests to the backend.
- Deployed the compiled React frontend to the server.
- Deployed Simon Service separately on port 3000.

## Current Limitations

User accounts and leaderboard scores are currently stored in server memory. Restarting the backend clears this information. Persistent database storage will be implemented in a later deliverable.

## Startup DB Deliverable

### Application data in MongoDB (50%)

- I updated Reaction Time to save game results in MongoDB Atlas. When a signed-in player finishes a game, `POST /api/score` saves the player's username, score, and date in the `reactiontime.scores` collection. The leaderboard retrieves saved results through `GET /api/scores`.

### User credentials in MongoDB (50%)

- Registration stores each username and a BCrypt password hash in the `reactiontime.users` collection. When a player logs in, the backend retrieves the account from MongoDB and checks the submitted password against the stored hash.

- The backend uses an HTTP-only cookie for the session, invalidates the session on logout, and requires players to sign in before submitting scores.

### Implementation files

- `service/database.js` connects to MongoDB Atlas and queries the `users`
  and `scores` collections.
- `service/index.js` defines the Express authentication and score routes.

# Startup WebSocket Deliverable

-  **Backend listens for WebSocket connection (20%)** - I added peerProxy.js to make it so the backend can connect to multiple players at the same time.

-  **Frontend makes WebSocket connection (20%)** - I made gameNotifier.jsx and connected it to my game so it can recieve updates from the backend.

-  **Data sent over WebSocket connection (20%)** - I made it so everytime someone starts a game or finishes a game it sends the information to the other players. It sends their username as well as their score when they finish.

-  **WebSocket data displayed in the application interface (20%)** - I added a live player activity section so you can see when other people are playing the game and what scores they are getting without refreshing the page.

-  **Application is fully functional (20%)** - I made it so the game uses actual data instead of placeholders. The scores and login information are still stored in MongoDB and the updates are sent in real time.

## Other things I added

- I updated vite.config.js to make sure the WebSocket works when running it locally.
- I made it so it works with both HTTP and HTTPS.
- I kept the design of the game the same and made the player activity fit with the rest of the game.
- I deployed Simon WebSocket to my Simon domain.

## Website

https://reactiontimecs260.click

## Simon

https://simon.reactiontimecs260.click