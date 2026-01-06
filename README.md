🛒 E-commerce Website UI (Angular)

This project is a front-end e-commerce UI built using Angular (latest version) as part of a recruitment assignment.
It demonstrates component-based architecture, API integration, and responsive UI design.

🚀 Features
  .Dynamic Navigation Bar built using API data
  .MEN category dropdown populated from API
  .MEN category items displayed as responsive cards
  .Clean component-based structure using standalone components
  .Fully responsive grid layout
  .Uses real API images (no hardcoded UI data)

🧱 Tech Stack
  .TypeScript
  .Angular (v21)
  .HTML5
  .CSS3
  .Angular HttpClient

🔗 APIs Used
Main Categories
https://ecomm.dotvik.com/v2kart/service/categories/mainCategories

Men Child Categories
https://ecomm.dotvik.com/v2kart/service/categories/men/tree

🧩 Application Structure
src/app
 ├── components
 │    └── navbar
 │         ├── navbar.ts
 │         ├── navbar.html
 │         └── navbar.css
 │
 ├── pages
 │    └── home
 │         ├── home.ts
 │         ├── home.html
 │         └── home.css
 │
 ├── services
 │    └── category.ts
 │
 └── app.ts

📌 Key Implementation Details

NavbarComponent
    .Fetches main categories dynamically
    .Displays MEN dropdown using child category API
    .Clean hover-based dropdown interaction

HomeComponent
   . Displays MEN category items as cards
   . Uses image URLs from API
   . Responsive grid layout
   . CategoryService
   . Centralized API handling using HttpClient

Keeps components clean and reusable

📦 Setup Instructions
1️⃣ Clone the Repository
    .git clone <your-github-repo-url>
    .cd ecomm-ui

2️⃣ Install Dependencies
 .npm install

3️⃣ Run the Application
 .ng serve

4️⃣ Open in Browser
http://localhost:4200

📱 Responsiveness
  .Uses CSS Grid with flexible columns
  .Automatically adjusts layout for different screen sizes
  .Suitable for desktop and tablet views

✅ Assignment Coverage
  .✔ UI recreation using Angular, HTML, CSS, TypeScript
  .✔ Dynamic navbar using provided APIs
  .✔ MEN category dropdown implemented
  .✔ Component-based and reusable architecture
  .✔ Responsive design
  .✔ Clean, readable code

👤 Author
Ankit Singh