Add three lines per week on what confused you and what fixed it.

Phase 0: use Linear's pricing page as reference [https://linear.app/pricing]

Baseline audit:

Red:

1. Closures and scope; how this is bound; prototypes at a high level
2. The event loop: call stack, microtasks vs macrotasks; promises and async/await
3. Why React re-renders; what key does; what useEffect is for and when it is wrong
4. What the browser does between receiving HTML and painting pixels
5. Tab order, focus, and what a screen reader announces for a button vs a div
6. Modules (import/export), and how the bundler turns them into a page

Yellow:

1. [ ] Array methods (map, filter, reduce), destructuring, spread, immutability

Green:

1. Flex vs grid; how position, stacking contexts and z-index interact

Benchmark:
Set root color,spacing, font size, font weight token in the root list for reusable purpose.
Change to checkbox input to toggle design.
Learn the box-shadow concept in css
Margin-top (auto) to keep the button at the bottom of the container
Use :not and :first-child concept to add left border

CLOSURE
Closure is a function that can access outer variables. All javascripts functions is closure.

Make Counter exercise:
Why MakeCounter still remembers its numbers?

- When the function is called, it created a notebook to save the current number.
- The inner function is created inside it, and it carries a link to the notebook
- Even after the makeCounter finishes, the inner function keeps that link, so 'count' stay alive and the function can read and update it each time it is called. the notebook stays alive after makeCounter finishes since the inner function still pointing to it.

PARALLEL REQUEST
Parallel request is much faster than calling the request one after another, especially on slow network (try it by go to network tab in dev console, enable the "Disable caching" and change No throlling to slow 4g)

Fetching API  
fetch only reject on network errors. For 404 and 500 I must check response.ok and throw error myself.

Loop
map method return a new array. When a task says to modify the array, use Loop or forEach. In real app code, we usually return a new data.

Search API

- Debounce waits until the user stop typing for a set time before running the function, so one search sends one request rather than one per letter.
- timer is declared outside the function that runs on every keystroke, so the keystroke share one memory slot (using a same timer), and each one can cancel the one before it.
- the 404 from the search API means "no matches", not "something broke". I return [] for it and show "No characters found" and the error message for real failure (network, 500). I check status === 404 before !response.ok, because !response.ok would also catch 404.
