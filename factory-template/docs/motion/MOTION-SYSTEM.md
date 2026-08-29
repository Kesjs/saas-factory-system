# Motion System

Motion is functional: feedback, continuity, hierarchy and orientation.

## Required states
- Button hover / pressed / loading / success / error.
- Interactive component hover / focus / pressed.
- Sidebar expand/collapse.
- Dialog/drawer enter/exit.
- Accordion/disclosure.
- Toast/notification entry/exit.
- Theme transition only when it improves continuity.

## Rules
- Respect `prefers-reduced-motion`.
- Never hide essential content behind animation.
- Never delay actions because of animation.
- Hover is never the only interaction signal and must have touch-equivalent behavior.
- Avoid gratuitous bounce, parallax, infinite loops and competing motion.
- Keep motion language and timing consistent across the product.
