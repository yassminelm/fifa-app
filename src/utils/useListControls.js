import { useState } from "react";

// recherche + ordre (utilisés dans toutes les pages de liste)
export default function useListControls(defaultSort) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState(defaultSort);
  const [dir, setDir] = useState("asc");
  return { search, setSearch, sortBy, setSortBy, dir, setDir };
}
