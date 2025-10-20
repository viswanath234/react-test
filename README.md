# CustomerLabs React Test — Segment Saving App

This project replicates the **CustomerLabs React Test** assignment.  
It contains a simple React application with a popup UI to **create and save user segments**, and an **Express proxy server** to forward the data to [Webhook.site](https://webhook.site).

---

## 🚀 Features

- “Save Segment” button opens a modal popup.
- Popup contains:
  - Segment name input field
  - Dropdown to add schemas
  - "+ Add new schema" link
  - Color-coded user/group schema indicators
- Added schemas appear in a blue box.
- You can add/remove multiple schemas.
- Clicking **Save the Segment** sends formatted JSON data to Webhook.site through a local Express proxy (to avoid CORS issues).

---

## 🧩 Folder Structure

project-root/
├── client/ # React frontend
│ ├── public/
│ │ └── index.html
│ ├── src/
│ │ ├── App.js
│ │ ├── components/
│ │ │ ├── SegmentPopup.js
│ │ │ └── SchemaDropdown.js
│ │ ├── SegmentPopup.css
│ │ ├── App.css
│ │ └── index.js
│ ├── package.json
│ └── node_modules/
│
└── backend/ # Express backend proxy
├── server.js
├── package.json
└── node_modules/

🖥️ How to Run Locally
Step 1: Clone or download the project
git clone https://github.com/your-username/customerlabs-react-test.git
cd customerlabs-react-test

Step 2: Install dependencies
For backend
cd backend
npm install

For frontend
cd ../client
npm install

Step 3: Run the servers
Option 1 — Run separately

Open two terminals:

Terminal 1 — Express server

cd backend
npm start

Server runs at 👉 http://localhost:5000

Terminal 2 — React app

cd client
npm start

App runs at 👉 http://localhost:3000
