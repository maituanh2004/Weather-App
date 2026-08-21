import { useState } from "react";

export default function SearchBar({ search }) {

  const [input, setInput] = useState("");

  function submitHandler(e) {
    e.preventDefault();

    if (!input.trim()) return;

    search(input);

    setInput("");
  }

  return (
    <form
      onSubmit={submitHandler}
      className="d-flex"
    >

      <input
        className="form-control me-2"
        placeholder="Search city..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        type="submit"
        className="btn btn-info"
      >
        Search
      </button>

    </form>
  );
}