# Activity 4  
## Angular Music Application Using API Data

**Student Name: ADEWALE OLAOMO**  
**Course:** Angular Front End Development  
**Instructor:** Bobby Estey  
**Activity:** Activity 4 – Angular Music App API Data  
**Date:** 3/7/2026

---

# Overview

This activity demonstrates the development of a full Angular web application that integrates with a backend REST API to manage music album data. The goal of this assignment is to extend the previous Angular music application that used static JSON data and modify it so that it retrieves and manipulates data through a RESTful API.

The Angular application communicates with the backend server using HTTP requests and implements complete CRUD functionality. Users are able to view artists, view albums belonging to an artist, create new albums, edit existing albums, and delete albums. All data operations are performed through the API endpoints provided by the backend service.
The purpose of this activity is to demonstrate an understanding of Angular service architecture, REST API integration, routing, component interaction, and the use of Bootstrap to create a responsive user interface.

The application was developed using Angular's standalone component architecture and follows modern Angular best practices. The service layer acts as a communication bridge between the Angular components and the backend API, ensuring that the application maintains a clean separation between the presentation layer and the data access layer.

---

![alt text](image-2.png)

**Angular Music Application Home Page**


# Table of Contents

1. Introduction  
2. Application Architecture  
3. Angular Project Setup  
4. Backend API Integration  
5. Music Service Implementation  
6. Routing Configuration  
7. Navigation Bar Implementation  
8. Artist List Component  
9. Album List Component  
10. Display Album Component  
11. Create Album Component  
12. Edit Album Component  
13. Delete Album Component  
14. API Data Flow  
15. Testing the Application  
16. Challenges Encountered  
17. Conclusion

# 1. Introduction

The purpose of Activity 4 is to build a working Angular application. This Angular application will talk to a REST API. The REST API is used for managing music data. In the activity the application used music data that was stored locally. This music data was in JSON format. Was hardcoded. This approach was good, for understanding how the parts of the application work together and how to design the user interface.. This is not how big web applications work in the real world. They do not use hardcoded music data. The Angular application will use the REST API to get the music data it needs.

When we are working on software the part that people see the front-end application usually talks to the part, the backend services using something called an API. These APIs help the applications get, make, change and remove data that is kept in a database. This way of doing things makes it easier to add people to work on the project and it is simpler to keep everything running smoothly. The front-end applications and backend services work together using APIs to make the software better.

For this activity I changed the Angular app to get its data from a Node.js and Express server.
The server has REST endpoints that let the Angular app do different things with album data.
The Angular app uses these endpoints to perform operations on album data.

The main goals of this activity are:

* Combining Angular with a REST API
* Making HTTP requests with Angulars HttpClient
* Showing data that changes from the server
* Creating, reading, updating and deleting data for albums
* Showing how parts of the application talk to each other
* Navigating between views, in the application using routing
* Creating a UI that works well on devices using Bootstrap

The application lets people look at artists and see the albums that each artist has. People can make albums change the information for albums that already exist and get rid of albums from the database. The application does all of these things through the backend API. You can see the changes right away in the application. The albums and the artists are updated immediately when you make any changes, to the albums.
This activity reinforces the importance of separating frontend and backend responsibilities in modern web applications.

---

![alt text](image-3.png)

**Running Backend API Server**

# 2. Application Architecture

The Angular Music Application is built in a way that keeps things simple and easy to understand. It does this by separating the parts that the user sees the parts that do the work and the parts that talk to the backend API. This makes the application easy to work with. Fix if something goes wrong.
The Angular Music Application has a main parts that work together these are:

### Angular Components (Presentation Layer)

Angular components are what make the user interface show up on the screen. They handle what happens when the user interacts with it. Each Angular component does one thing like showing a list of artists or listing all the albums or letting you edit the details of an album.

### Angular Service Layer

The service layer helps connect components to the backend API.
It uses Angulars HttpClient module to send HTTP requests.
This way it gets responses back from the API.
The service layer is, like a bridge.
It helps Angular components talk to the backend API.
The HttpClient module is key here.
It sends out requests. Brings back replies.

### Backend REST API

The backend API is made using Node.js and Express. This is what allows the Angular application to get information, about artists. It also lets the application do things like add, remove and change album data. The Angular application can do this because the backend API has addresses that it can use to talk to it. These addresses are called REST endpoints. They make it possible for the Angular application to work with the album data and the artist data.

### Database Layer

The backend talks, to a database. This database stores album information.
It helps keep the application data safe and stored for a time.
The relational database is used to store album information.
It makes sure that the data is not lost when the application is closed.
The backend and the relational database work together.
The relational database stores and manages the album information.
The application data is kept in the database.

---

### Architecture Flow

Angular UI  
↓  
Angular Service  
↓  
HTTP Requests  
↓  
Express REST API  
↓  
Database

---

This system has layers and it follows the way big companies make software these days. It makes sure that the business part of the system is separate from the part that people see. The business logic and the presentation logic are not mixed up they are in layers. This is a thing because it makes the system easier to understand and work with. The business logic is separate, from the presentation logic so people can change one part without affecting the part.

---

![alt text](image-4.png)

**API endpoints Collection tested in Postman**

# 3. Angular Project Setup

The Angular Music Application was made with the Angular CLI. This tool gives us a way to set up and organize our Angular projects. The Angular CLI makes it easy to create parts of the application like components and services and to set up the routes that the application will use. The Angular Music Application uses the Angular CLI to keep everything running smoothly.

## Project Creation

The project was initialized using the following command:
**ng new musicapp**

During project creation, the following options were selected:  
- Routing: Enabled
- Stylesheet Format: CSS

Enabling routing allows the application to navigate between multiple pages such as artist lists, album lists, and album editing screens.
After the project was created, the Angular development server was started using the command:
 **ng serve**

This command compiles the Angular application and launches a local development server that can be accessed through the browser.
The application was tested by opening the following URL in a web browser:

http://localhost:4200

## Installing Bootstrap

Bootstrap was added to the project in order to provide responsive UI components and layout utilities. Bootstrap allows the application to maintain a professional user interface with minimal custom styling.
Bootstrap was installed using npm:
 **npm install bootstrap**  
 The Bootstrap CSS file was then added to the angular.json configuration file so it would be globally available throughout the application.

Example configuration:
 "styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
]
Once Bootstrap was integrated, the application was able to utilize responsive components such as navigation bars, cards, forms, and grid layouts.

## Standalone Component Architecture

This application uses Angulars standalone component architecture. It does not use the NgModules. The standalone components in this application allow the components to directly import the dependencies that the components need. These dependencies include the CommonModule and the RouterModule and the FormsModule.
This makes the project structure a lot simpler. It also reduces the amount of configuration that the user has to do. The standalone components, in this application really simplify things.

Standalone components were used for:
- List Artists
- List Albums
- Display Album
- Create Album
- Edit Album
- Delete Album

This modern Angular approach improves maintainability and readability of the project.

---

![alt text](image-5.png)

**Angular project running in browser**


# 4. Backend API Integration

In this activity I integrated the Angular application with a backend REST API.
The API was developed using Node.js and Express.
It provides endpoints, for the Angular application to get artist information.
The endpoints also let the application perform operations on album data like creating, reading, updating and deleting it.
The API and Angular application work together seamlessly.
The backend API handles requests. Sends back data in a format the Angular application can understand.
This integration enables the Angular application to display artist information and manage album data effectively.
The backend server runs on a separate port and communicates with the Angular application through HTTP requests.

## Backend Server Setup

The backend server was made using the Express framework. The Express framework is a tool for making websites with Node.js. It helps people make websites that can talk to each other quickly and easily.
The main file, for the server sets up a things. It sets up the middleware and the routes that the server will use. It also starts the server.

Example server initialization:

- Express application created
- JSON body parsing enabled
- CORS enabled
- Security headers enabled using Helmet

The server is started using the command:
**npm start**

Once the server is running, the API becomes available at:
http://localhost:5000

## REST API Endpoints

The backend exposes several endpoints that allow Angular to interact with the album data.

Artist endpoint:
**GET /artists** (Returns a list of unique artists from the database.)

Album endpoints:
**GET /albums**  (Returns all albums.)


**GET /albums/:artist**  (Returns albums belonging to a specific artist.)


**POST /albums**  (Creates a new album.)


**PUT /albums**  (Updates an existing album.)


**DELETE /albums/:albumId**  (Deletes an album from the database.)


These endpoints allow the Angular frontend to fully manage album data through API requests.

## Cross-Origin Resource Sharing (CORS)

The Angular application runs on port 4200. The backend API runs on port 5000. This means that Angular application and backend API need to talk to each other. Since Angular application and backend API are, on ports we have to let them make requests to each other.
The CORS middleware was enabled in the Express server:
**app.use(cors());**

This allows the Angular application to communicate with the backend server without being blocked by browser security policies.

---

![alt text](image-6.png)
  
**Showing API running in terminal**

# 5. Music Service Implementation

The Angular Music Service is like a messenger, between the Angular components and the backend REST API.
It helps the Angular components talk to the backend REST API.
The Angular Music Service makes sure that the Angular components do not directly call the HTTP endpoints.
Instead the Angular Music Service handles all the API calls.
This makes the Angular Music Service very useful because it makes the code easier to maintain. It follows the rules that Angular says are best.
The Angular Music Service is important for the Angular components and the backend REST API to work together smoothly.

## HttpClient Integration

Angulars HttpClient module helps send HTTP requests to the backend API.
To make HTTP requests, in services I added the HttpClientModule to the app configuration.

The service defines a base API URL:
http://localhost:5000

All API requests are built using this base URL.

## Service Responsibilities

The Music Service performs several operations including:

- Retrieving the list of artists
- Retrieving albums
- Retrieving albums by artist
- Creating new albums
- Updating existing albums
- Deleting albums

Each of these operations sends an HTTP request to the appropriate API endpoint and returns an Observable.

## Observables

The Angular HttpClient gives us Observables of the actual data. This is really helpful because Observables let us handle the information that comes back from the API in a way that does not block everything
Our components need to subscribe to these Observables to get the data that the server sends back. The Angular HttpClient returns Observables. This is what our components use to get the data, from the server.

Example:
**this.service.getArtists().subscribe(data => {this.artists = data;});**

This ensures that the UI updates when the data becomes available.

## Benefits of Using a Service Layer

Using a dedicated service layer provides several benefits:

- Separation of concerns
- Reusable API calls
- Cleaner component code
- Easier debugging
- Improved maintainability

The service acts as a façade that hides the complexity of HTTP communication from the Angular components.

---

![alt text](image-16.png)
**Showing MusicService code**

# 6. Routing Configuration

The Angular Router was used to help people move between parts of the application. This routing thing makes the application work like it has pages but it is really just one page.
We set up routes so that certain urls would take you to parts of the application like the Angular components.

## Application Routes

The following routes were configured for the application:

**/create**  (Displays the Create Album component.)

**/list-artists**  (Displays the list of artists.)

**/list-albums**  (Displays albums for a selected artist.)

**/display/:id**  (Displays album details.)

**/edit/:artist/:id**  (Allows editing an existing album.)

**/delete/:artist/:id**  (Allows deletion of an album.)


The default route redirects users to the artist list.
Example configuration:
**{ path: '', redirectTo: 'list-artists', pathMatch: 'full' }**

## Parameterized Routes

Some routes include dynamic parameters such as album ID or artist name. These parameters allow the application to load specific data.

Example:
**/edit/Michael Jackson/4**

Angular's ActivatedRoute service is used to retrieve these parameters inside components.

Example:
**const id = this.route.snapshot.paramMap.get('id');**

This ID is then used to request the correct album from the API.

---

![alt text](musicrouting.png)

**Showing routes configuration file**

# 7. Navigation Bar Implementation

The Angular Music Application has a navigation bar that adjusts to screen sizes.
This navigation bar helps users move between parts of the application easily.
It was built using Bootstrap components to make it look neat and professional.
The navigation bar is a part of the Angular Music Application.
It makes it simple for users to find what they are looking for.
The use of Bootstrap components ensures that the navigation bar looks good, on all devices.
The Angular Music Applications navigation bar is a feature that enhances the user experience.
The navigation bar is at the top of the application. It stays the same on all pages.

* It helps you quickly get to features.

* You can create albums from it.

* You can see the list of artists from it.

* You can also access resources from it.

The navigation bar is always there, for access.

## Navigation Bar Features

The navigation bar includes the following menu options:

- **GCU Home** – Opens the Grand Canyon University website in a new browser tab.
- **Create** – Navigates to the Create Album page where users can add new albums.
- **Artist List** – Displays all artists available in the system.
- **About** – Displays the application version information.

Bootstrap’s responsive navbar component was used to ensure that the menu collapses into a toggle button on smaller screens such as mobile devices.

## Router Integration

Angular’s routerLink directive was used to connect navigation links with application routes. This allows Angular to load components dynamically without reloading the entire page.

Example:
**routerLink="/create"**

This approach improves application performance and provides a smoother user experience.

## About Feature

The "About" menu item triggers a simple function that displays the application version using an alert dialog.
Example functionality:
**displayVersion()**  
Shows application version information.
This provides a quick way for users to identify the current version of the application.

---

![alt text](image-7.png)

**Navigation bar**

# 8. Artist List Component

The Artist List part of the application is what shows all the artists that're in the music database. It gets the artist information from the backend API. Then shows it to the user as a list that they can click on.
When the user picks an artist, from the Artist List the application then loads all the albums that belong to the Artist List choice they made.

## Data Retrieval

Artist data is retrieved from the backend using the following API endpoint: **GET /artists**  
The Music Service calls this endpoint using Angular’s HttpClient and returns the result as an Observable.
The component subscribes to this Observable and stores the returned artist data.  
Example workflow:

1. Component loads.
2. Service sends request to backend API.
3. API returns artist list.
4. Angular updates the UI.

## Displaying Artists

Artists are displayed using a Bootstrap list group component. Each artist appears as a clickable list item.
Example display structure:

- AC/DC  
- Gorillaz  
- Michael Jackson  
- The Beatles  

Users can click any artist name to view albums associated with that artist.

## Artist Selection

When a user clicks an artist name, the application stores the selected artist and passes it to the List Albums component.  
Example functionality:
**onSelectArtist(artist)**

This method updates the selectedArtist variable and triggers the album list to load.

---

![alt text](image-11.png)

**Showing the list of artists**

# 9. Album List Component

The Album List shows all albums of a chosen artist.
It gets the artists name as an input. Then finds albums by that artist.
The Album List component is like a list of albums, by an artist.
This list is made by getting the artists name and then loading their albums..

## Input Parameter

The selected artist is passed from the Artist List component using Angular’s Input decorator.  
Example:
**@Input() artistName**  
This allows the component to dynamically update when a different artist is selected.

## Loading Albums

Albums are retrieved from the backend using the following API endpoint:
**GET /albums/:artist**  
The Music Service sends an HTTP request to the API and retrieves all albums belonging to the specified artist.The component subscribes to the response and updates the album list.

## Album Display

Albums are displayed using Bootstrap cards. Each card contains the following information:

- Album image
- Album title
- Release year
- Action buttons

Each album card includes the following actions:

- **View** – Displays album details
- **Edit** – Opens album editing page
- **Delete** – Removes album from the database

This layout makes it easy for users to manage their music collection.

---

![alt text](image-10.png)

**Showing albums of a selected artist**

# 10. Display Album Component

The Display Album part gives us information about the album we pick. This part shows up when we click the View button, from the list of albums.

## Album Details

The following information is displayed:

- Album title
- Artist name
- Release year
- Album description
- Track list

This provides users with a complete overview of the selected album.

## Track List Display

Each album includes a list of tracks. These tracks are displayed using a Bootstrap list group.  
Example track display:
1 – Song Title  
2 – Another Song  
3 – Final Track

Angular’s structural directive *ngFor is used to iterate through the track list and display each item.

## Conditional Rendering

The album details show up when you pick an album.
The *ngIf directive in Angular makes sure the component shows up when there is valid album data.
It checks if the album data is good and then it displays the details.
This way you do not see details.
The details are, for the album you choose.
Angular helps to show or hide the component.
It uses *ngIf to check for album data.

Example:
***ngIf="album"**

This prevents the UI from displaying empty or invalid data.

---

  ![alt text](image-9.png)

**Album details and track list**

# 11. Create Album Component

The Create Album part lets people add music albums.
It shows how to create something
This is about adding albums to your music collection.
The Create Album component is, for creating albums.

## Form Implementation

The form was built using Angular Forms and includes fields for:

- Artist name
- Album title
- Release year
- Album description
- Album image URL
- Track list  
Users can enter the required information and submit the form to create a new album.

## API Integration

When the form is submitted, the Music Service sends a POST request to the backend API.  
Endpoint used: **POST /albums**  
The backend server receives the album data and stores it in the database.

## User Experience

When you make an album and it is done the program sends you back, to the page that shows all the artists. This way you can see the album you just made on the artist list page.

---
![alt text](image-8.png)

**Create album form**

# 12. Edit and Delete Album Components

The application lets you change and delete albums, from the database.  
These features make the application able to do all four database operations:

* create

* read

* update

* delete.

The application now supports adding, viewing, changing and removing albums.

## Edit Album

The Edit Album component allows users to update existing album information.  
Steps involved:

1. User clicks the Edit button.
2. The application navigates to the Edit Album page.
3. The selected album data is loaded into the form.
4. The user modifies the information.
5. The updated data is submitted to the API.

API Endpoint: **PUT /albums**

The backend updates the album record in the database.

## Delete Album

The Delete Album feature allows users to remove albums permanently from the system.  
Steps involved:

1. User clicks Delete button.
2. Application sends a DELETE request to the API.
3. The album is removed from the database.

API Endpoint: **DELETE /albums/:albumId**

After deletion, the album list refreshes automatically to reflect the changes.

---

![alt text](image-12.png)

**Showing edit album screen**

![alt text](image-13.png)

**Showing delete album confirmation**


# 13. Testing and Results

The Angular Music Application was checked carefully to make sure that all of the Angular Music Application features work the way they should and talk to the backend API in the right way.

## Functional Testing

Each application feature was tested individually to confirm correct behavior.  
Features tested include:

- Artist list retrieval
- Album list retrieval
- Viewing album details
- Creating new albums
- Editing existing albums
- Deleting albums

All API endpoints were verified using both the Angular application and backend logs.

## UI Testing

The user interface was tested for:

- Responsive design
- Navigation functionality
- Form validation
- Dynamic data updates

Bootstrap ensured that the interface adapts properly to different screen sizes.

## Integration Testing

Integration testing showed that the Angular part works with the Node.js part.
The application can. Receive data correctly over the internet and do database tasks without any issues.
The end result is a music management application that really works.
It helps users manage artists and albums easily, through a website.
Users can now add, edit and delete artists and albums using the web interface.
The application is fully functional and ready to use.

---

![alt text](image-15.png)

**Showing full application working with artist list and albums**

# 14. Research Question
Research how an Angular application maintains a logged in state. How does it communicate this state
to the server?

**Ans:**

Angular applications keep people logged in using a way that does not store anything on the server. This is usually done with something called JSON Web Tokens.
Angular is different from websites that use cookies to remember who you are.
Since Angular is a Single-Page Application it talks to the backend API in a way that does not need to remember anything about you.
This means Angular applications work with the backend API without storing any information about the user, on the server.
Angular uses JSON Web Tokens to keep you logged in.  
**Maintaining Logged-In State in the Browser**  
The core of the logic lives in a dedicated, injectable AuthService. This service is the single source of truth for authentication status 
* Token Storage: When a user successfully logs in, the backend server validates their credentials and generates a unique JWT. This token, which contains encoded user information and an expiration time, is sent back to the Angular app and is typically stored in the browser's localStorage or sessionStorage . localStorage is common for persistence across browser sessions.
* Reactive State: The AuthService uses an RxJS BehaviorSubject to hold the current authentication state (e.g., isAuthenticated$). Components throughout the app can subscribe to this observable to reactively update the UI—showing a "Logout" button if true, or a "Login" button if false
* Route Protection: Angular's routing mechanism uses Route Guards (like AuthGuard) to protect pages that require authentication. These guards check the state from the AuthService (or check for the token's existence) before allowing access to a route. If the user isn't authenticated, the guard automatically redirects them to the login page  

**Communicating State to the Server**
* HTTP Interceptor: The primary mechanism for this is an HTTP Interceptor. This is a special class that automatically "intercepts" every outgoing HTTP request from your app
* Attaching the Token: Inside the interceptor, code retrieves the JWT from storage (e.g., localStorage.getItem('auth_token')) and clones the outgoing request object, adding an Authorization header. The header follows the standard format: Authorization: Bearer <your_jwt_token>
* Server Validation: The backend server receives this request, extracts the token from the header, and validates its signature and expiration. If the token is valid, the server processes the request; if not, it returns a 401 Unauthorized error, prompting the Angular app to log the user out 


# 15. Conclusion

This activity showed how to build a full-stack web application.
I did this by combining a frontend with a Node.js and Express backend API.
The project worked well. Used key web development ideas, like
Core web development concepts
The project successfully implemented these concepts including:

- Angular standalone components
- REST API integration
- CRUD operations
- Routing and navigation
- Responsive UI design

The Angular application talks to the backend API by sending HTTP requests. It then uses the information it gets back to change the user interface. This happens automatically so the user interface is always showing the data from the backend API. The Angular application does this so that the user interface is always up to date, with what's going on with the backend API.

People can take care of their music collection by making albums looking at the ones they have changing the ones that need it and getting rid of the ones they do not want anymore. They can do all of this with a music collection system that's easy to use. The music collection system has an interface that helps people manage their music collection, which is their collection of music by creating new music albums viewing their music albums updating their music albums and deleting their music albums.  
This project is an example of how to do things right when it comes to building websites. It shows us what works well in web development. For instance it keeps parts of the project separate which is really important. This project also uses service layers, which means we can use the same code in many places.. It is built using components, which is like building with blocks. This project shows us how to use component-based architecture. The people who made this project wanted to show that separation of concerns and reusable service layers are important, in web development. They also wanted to show how to use component-based architecture in a project.  
Overall this application gives a starting point for creating web apps that use frontend frameworks and backend APIs together.
It helps you build web applications that can handle a lot of traffic and users.
The application provides a base, for scalable web apps.
These web apps combine frontend frameworks with APIs.