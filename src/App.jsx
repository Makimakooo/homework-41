import React from "react";
import "./App.css";
import MessageComponent from "./components/MessageComponent";

function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("✨ Дані завантажено успішно! Вітаємо у світі React 19 🌈");
    }, 2000);
  });
}

export default function App() {
  const dataPromise = fetchData();

  return (
    <div className="app-container">
      <div className="card">
        <h1>🌟 React use() Demo</h1>
        <p className="subtitle">
          Асинхронне завантаження даних із Promise за допомогою нового хука{" "}
          <code>use()</code>
        </p>

        <React.Suspense fallback={<p className="loading">⏳ Завантаження...</p>}>
          <MessageComponent promise={dataPromise} />
        </React.Suspense>
      </div>

      <footer>Створено з ❤️ за допомогою React &amp; Vite</footer>
    </div>
  );
}