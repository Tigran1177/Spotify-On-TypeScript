import type { ChangeEvent, FormEvent, KeyboardEvent } from "react";


export function SearchBar() {

const handleSearch = (event: ChangeEvent<HTMLInputElement>): void => {
    const query = event.target.value;
}

const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Perform search with the query
}
const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
        event.preventDefault();
        // Perform search with the query
    }
}
  return (
   <form onSubmit={handleSubmit}>
<input 
onChange={handleSearch}
onKeyDown={handleKeyDown}
placeholder="Search for songs, artists, albums..."
/>
   </form>
  );
}