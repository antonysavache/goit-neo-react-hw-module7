# Contact Book - Final React Homework Module 7

This is a contact management application built with React, Redux Toolkit, and async operations.

## Features

- Add new contacts
- Delete contacts
- Search/filter contacts by name
- Persistent storage using external API
- Loading states and error handling

## Tech Stack

- React 19.1.1
- Redux Toolkit
- Axios for HTTP requests
- CSS Modules for styling
- MockAPI.io for backend

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your backend on [mockapi.io](https://mockapi.io):
   - Create a project
   - Add resource "contacts" with fields:
     - name (string)
     - number (string)
   - Copy your project URL

4. Update the API_URL in `src/redux/contactsOps.js` with your mockapi.io URL

5. Start the development server:
   ```bash
   npm start
   ```

## Project Structure

```
src/
├── components/
│   ├── Contact/
│   │   ├── Contact.jsx
│   │   └── Contact.module.css
│   ├── ContactForm/
│   │   ├── ContactForm.jsx
│   │   └── ContactForm.module.css
│   ├── ContactList/
│   │   ├── ContactList.jsx
│   │   └── ContactList.module.css
│   ├── Loader/
│   │   ├── Loader.jsx
│   │   └── Loader.module.css
│   └── SearchBox/
│       ├── SearchBox.jsx
│       └── SearchBox.module.css
├── redux/
│   ├── store.js
│   ├── contactsSlice.js
│   ├── contactsOps.js
│   └── filtersSlice.js
├── App.jsx
├── main.jsx
└── index.css
```

## Backend API

The app uses MockAPI.io with the following endpoints:
- GET /contacts - fetch all contacts
- POST /contacts - add new contact
- DELETE /contacts/:id - delete contact by ID
