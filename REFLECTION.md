# Technical Reflection

**1. Why did you choose this implementation approach?**

React, TypeScript, and Vite let me build a clean, typed app fast, with no backend needed. One hook (`useProjects`) handles all data logic, so I didn't need Redux or other state libraries for just one type of data. Plain CSS was enough, so I skipped Tailwind or a UI library to save setup time.

**2. What tradeoffs did you make?**

- Used `localStorage` instead of a real API. This is simple, but the loading and error states are simulated, not real.
- No router, since the app only has one view.
- IDs are just `max + 1`, not UUIDs. Simple, but not safe if multiple users edited at once.
- Status and Priority are fixed lists, not editable by the user.

**3. What would you improve given more time?**

- Add toast notifications after create/update/delete.
- Add "undo" after delete instead of only a confirm dialog.
- Add pagination if the project list got large.

**4. What was the most challenging part?**

Making the loading and error states feel real without a backend. I had to add a fake delay and a way to detect broken storage data so those states actually show up and can be tested.

**5. Did you use AI tools?**

Yes, absolutely, I work with Claude (via Claude Code). It helped develop the project a LOT faster (very useful if the team is on a RUSHED schedule), write the components, the data hook, validation, and styling, and ran a browser test to check create/edit/delete all worked before submitting. I reviewed all the code it wrote.
