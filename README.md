## Final Project Enhancement

### Enhancements Implemented

- Search
- Markdown Support

### Video Demonstration

https://www.youtube.com/watch?v=NB5cWFSI2VU

### Features Added

- Search on home page that filters posts by title/body, short debounce so it doesn't search on every keystroke
- A clear button that resets the search and brings back the full post list
- "No matches found" and "No posts yet" messages depending on whether the search is empty or the database has no posts at all
- Posts can be written in markdown
- Live preview in post form that shows the formatted markdown
- Post cards on the home page show plain text previews instead of markdown symbols

### Technical Implementation

- Back end (server.js): GET /api/posts takes a search term and finds posts with it in the title or body, not case sensitive. Special characters are escaped so they don't break the search.
- Search (Home.jsx, api.js): search box that waits til you stop typing, a clear button, and separate "no posts yet" and "no matches" messages. getPosts sends the search term to the API.
- Markdown (PostDetail.jsx, PostForm.jsx, PostCard.jsx): posts show as formatted Markdown, the form has a live preview, and post cards strip out the Markdown symbols.
- Main challenges: special characters like * and . breaking the search, and telling "no posts at all" from "no search results."

### New Dependencies

- react-markdown - renders post body text as formatted Markdown
- remark-gfm - adds GitHub type markdown support to react-markdown
- remove-markdown - strips Markdown syntax so the home page post cards show plain text previews

### Setup Instructions

1. Install the back-end dependencies in the project root: `npm install`
2. Install the front-end dependencies: `cd client`, then `npm install`
3. Create a `.env` file in the project root with `MONGO_URI` and `JWT_SECRET` (the enhancements above don't require any additional variables)
4. Start the back end in the project root: `npm run server`
5. Start the front end in a second terminal: `cd client`, then `npm run dev`
