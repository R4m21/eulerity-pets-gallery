# 🐾 PetGallery

A responsive React + TypeScript application built as part of the Eulerity frontend engineering assessment. It fetches pet data from an external API and presents it in an interactive gallery with search, sorting, selection, pagination, and download features.

---

## ✨ Features

- Responsive grid layout (mobile → desktop)
- Real-time search by name or description
- Sorting options (A–Z, Z–A, Newest, Oldest)
- Multi-select pets with persistent state
- Batch download selected images
- Pagination (8 items per page)
- Dynamic pet detail page (`/pets/:id`)
- Loading, error, and empty states handling
- Global state management using React Context
- Custom hook for API data fetching (`usePets`)

---

## 🛠 Tech Stack

- React 19
- TypeScript
- Vite
- styled-components
- react-router-dom v7
- Context API

---

## 🌐 API

Pet data is fetched from:

https://eulerity-hackathon.appspot.com/pets

---

## 📁 Project Structure

```

src/
├── components/
├── pages/
├── hooks/
├── context/
├── types/
├── styles/
├── utils/
├── App.tsx
└── main.tsx

````

---

## 🚀 Getting Started

### Install dependencies
```bash
npm install
````

### Run development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

---

## 📌 Notes

* Initially mock JSON data was used during development, later replaced with live API integration.
* Focus was on clean UI, reusable components, and scalable architecture.

---

## 👨‍💻 Author

Built by **Maniram** as part of the Eulerity frontend engineering assessment.

---

## 📄 License

This project is for assessment/demo purposes.
