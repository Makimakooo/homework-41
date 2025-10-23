import React, { use } from "react";

function fetchMessage() {
  // Симулируем асинхронный запрос с задержкой 2 секунды
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Привіт! Це повідомлення завантажено асинхронно 🚀");
    }, 2000);
  });
}

export default function MessageComponent({ promise }) {
  const message = use(promise);
  return <p>{message}</p>;
}