# Contact Manager

This project is a basic full stack application used to store and manage contact details. It allows users to add new contacts, view existing ones, update information, delete entries, and search through the list.

## Features
- Create new contacts  
- Display all saved contacts  
- Update contact details  
- Remove contacts  
- Search contacts instantly  

## Technologies Used
- HTML, CSS, JavaScript (Frontend)
- Node.js with Express (Backend)
- MySQL (Database)

## Running the Project
1. Go to the backend folder and start the server:
   npm install  
   node server.js  

2. Open the frontend by running `index.html` in a browser.

## API Overview
- GET `/contacts` → fetch all contacts  
- POST `/contacts` → add a contact  
- PUT `/contacts/:id` → update a contact  
- DELETE `/contacts/:id` → remove a contact  

## Note
The server and database run locally on your system.

## Output
### error
![image](img/contact-manager-ss1.png)
### error1
![image](img/contact-manager-ss2.png)
### add
![image](img/contact-manager-ss3.png)
