"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      onClick={() => setIsFavorite(!isFavorite)}
      className="mt-4 block border px-3 py-1 rounded"
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}