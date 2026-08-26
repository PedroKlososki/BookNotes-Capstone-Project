# Book Notes - Capstone Project

A Node.js projects that use PostgreSQL to Create, Read, Update and Delete(CRUD) book notes about books that i read; 

## Technologies Used


- **Node.js** - JavaScript runtime enviroment
- **Express** - Fast, unopinionated, minimalist web framework
- **Body-parser** - Node.js body parsing middleware
- **pg** - PostgreSQL Client for Node.js

## Prerequisites

Before running this project, ensure you have the following installed:
- [Node.js](https://nodejs.org) (v18 or higher recommended)
- npm (comes bundled with Node.js)

## Installation & Setup

Follow these steps to get your development environment running:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/PedroKlososki/BookNotes-Capstone-Project.git
   cd BookNotes-Capstone-Project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Create Database:**
   Follow instruction on db.sql and index.js

4. **Start the server:**
   ```bash
   nodemon index.js
   ```

The server should now be running at `http://localhost:3000`.

## Endpoints    

Here are the available routes in this application:

| Method | Endpoint | Description | Request Body (JSON) |

|**GET**| `/` | Home page | none |

|**POST**| `/search` | filter notes | `{ "book_name": "string", "recency": "ASC" or "DESC", "star": number}` |

|**GET**| `/new` | Render new note page | none |

|**POST**| `/new` | Create new note | `{ "book_name": "string", "author_name": "string", "isbn": "string", "book_name": "string", "text": "string", "star": number }` | 

|**POST**| `/edit` | Render edit page | `{ "id": number }` |

|**POST**| `/edit/save` | Save values of edited note | `{ "book_name": "string", "author_name": "string", "isbn": "string", "book_name": "string", "text": "string", "star": number }` |

|**POST**| `/delete` | Delete clicked note | `{ "id": number }` |