# Final Project Plan

## Milestone 1: Plan

Path: B (two medium enhancements)

### Enhancement 1: Markdown Support

What the user will see:

Users will be able to write their posts using markdown, like headings, bold, italisization. When a post is opened it will show up formatted instead of showing the raw symbols. The post form will also have a preview so you can see what your post will appear like while you're actively typing.

Back-end changes: none

Front-end changes:

- Add a preview box next to the body textarea in PostForm.jsx
- Use react-markdown and remark-gfm in PostDetail.jsx so the post body shows up as Markdown
- utilize remove-markdown to fix PostCard.jsx so the little preview on the home page doesn't show markdown symbols
- Additional CSS so lists, headings and links look ok

New packages: react-markdown, remark-gfm, remove-markdown

What I will test:

- If I type HTML into a post, it just shows as text and doesn't run
- Headings, bold, italic, and links show up right on the post page
- Numbered lists and bullet lists look right
- Preview in the form looks the same as the post page
- The post cards on the home page show normal text and not markdown symbols (#,*,etc.)

___

### Enhancement 2: Search

What the user will see: There'll be a search box on the home page where you can type and find posts that have the matching word in the title/body. Results will continue to change as words are being typed like F3 on a browser.

Back-end changes:

- If search is empty, return all the posts like normal
- Change the GET /api/posts so it can take on search value (like /api/posts?search=react)
- Search in both title and body using $regex with $or, and make it not case sensitive
- Escape special characters like . and * so they don't mess up regex

Front-end changes:

- Add a search box and a clear button to Home.jsx (or maybe make a separate SearchBar.jsx)
- Add delay with setTimeout in useEffect so only searches after you stop typing for a second, instead of every single keystroke
- Make the loading message only show in the post list part so the search box doesn't disappear while it's loading
- Show "No matches" if nothing matches search
- Change getPosts in api.js so it sends the search text

New packages: none

What I will test:

- Searching also finds the post titles
- Results show up after stoping typing without clicking anything
- Searching finds words in post body
- UPPERCASE and lowercase search
- Typing things like * or . doesn't break server
- Clear button
- "No result" button

### Task List

Week 2 (search):
1. Get the back end search working in GET /api/posts
2. Fix the special characters problem so the server doesn't crash
3. Add the search box to Home.jsx with the delay, and update getPosts in api.js
4. Add the "no results" message and the clear button

Week 3 (markdown):
5. Install react-markdown and remark-gfm and get posts showing as Markdown in PostDetail.jsx
6. Add the preview to PostForm.jsx
7. Get rid of the Markdown symbols on the post cards with remove-markdown
8. Add CSS so the Markdown stuff looks good

Week 4:
9. Go back and test everything from Activities 1-9 plus the new stuff to make sure nothing broke, and fix any bugs

### Questions or Risks

### (for markdown feature)
- Could my existing css styling cause any clashing with the markdown styling?
- Not sure if remove-markdown knows about the extra stuff remark-gfm adds, like tables or strikethrough. Might want to make a test post with a table and see if the home page card looks weird.
- Not sure if the preview is going to feel slow on a really long post since I think it re-renders the markdown on every keystroke.

### (for search feature)
- What happens if there's no posts in the database, does searchbox still show up fine or does something break?
- If the page is refreshed or I click to a different page, does my search just disappear or go back to showing what I had at the end of the refresh.
- I used $regex but I read that it can be slow on bigger collections since it can't really use an index properly. Probably doesn't matter for this project but not 100% sure.
- don't know if api.js is handling weird characters ok when it builds the URL, like spaces or symbols. Might need to test that.
- Should I trim spaces from the search box before sending it? What happens if someone just types a space.

___

## Milestone 2: Progress

Task status:

1. Get backend search working [complete]
2. Fix special character regex issue [complete]
3. Add search box + debounce to Home.jsx [complete]
4. Add "no results" message and clear button [complete]
5. Install react-markdown/remark-gfm, render posts as Markdown [complete]
6. Add preview to PostForm.jsx [complete]
7. Strip Markdown symbols on post cards [complete]
8. Add CSS for Markdown styling [complete]
9. Retest Activities 1-9 + new features [complete]

### What works now:

- On the frontend I added a search area to Home.jsx that waits half a second after typing before sending a request (debounce) so it's not hitting the API on every letter. 
- Clear button that brings back the full list.
- split the empty states so it shows "No matches found" when the search doesn't hit anything and "No posts yet" when there's actually nothing in the database.
- While a search is loading only the post list changes so the page keeps looking correct.
- search term won't be saved anywhere so a page refresh will make the full post list show even if there was a search before.

(For the backend) 
- GET /api/posts takes an optional search parameter now. It checks the term against the title and body with $regex and $or, with the "i" flag so varying capitalization doesn't break anything.
- Ran into an issue where characters like *, ., +, and $ were read as regex syntax and broke the request, so I escaped them before building the query.
- Empty search just skips the filter and returns everything normally.

### Problems:
- Originally had 1 second planned debounce but changed to .5 seconds after testing.
- Originally had "Loading posts..." take over the full screen on every search, which caused the search box and header to disappear while typing. Fixed this by moving the loading check to only swap out the post list (using ai to walk through the issue). 
- Another issue I ran into was an empty post list could mean both no posts in the database at all, or just no search matche (using "posts.length === 0" couldn't tell which). This was fixed by checking the search term was active, so the correct message shows depending on the corresponding cause.

### Changes to the plan:

- Changed search debounce from the 1 second to 0.5 after some tests, since 1 felt slow.

- (everything else matches milestone 1 plan)

### Remaining Work:

none

## Final: Test Results

### Search

- Finds words in titles - pass
- Finds words in the body - pass
- Uppercase and lowercase give the same results - pass
- Special characters like * . + $ ? don't break the server - pass
- Empty search shows all posts - pass
- Results show up after I stop typing - pass
- Clear button brings back the full list - pass
- "No matches found" message shows - pass

### Markdown

- HTML shows as text and doesn't run - pass
- Headings, bold, italic, and links work - pass
- Bullet and numbered lists work - pass
- Preview matches the post page - pass
- Post cards show plain text - pass

### Activities 1-9

- Register, login, create, edit, and delete still work - pass


## AI Usage

Tools: Claude Code

What I used them for:

- Milestone 1: Helped with task list and order of tasks, understanding what front-end and back-end changes would be necessary and thinking about different risk / edge cases for the markdown and search feature.

- Milestone 2: I used Claude to make a checklist for my four existing steps for week 2. starting with Home.jsx I'd use this plan to assist in writting the changes. Specific time I used AI for assistance were for the clear button logic (resetting the search term and only showing the button when there's text to clear), the "no matches" vs "no posts" messaging logic, figuring out why the load screen would initially hide the search box and fixing it by moving the loading check to only affect the post list. (as referenced above)

How I checked the result: Partially read docs for react-markdown, remark-gfm, remove markdown and MongoDB's $regex operator to review how these tools actually work in more detail.