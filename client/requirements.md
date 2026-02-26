## Packages
framer-motion | Page transitions and scroll-triggered animations for the premium feel
clsx | Utility for constructing className strings
tailwind-merge | Utility for merging tailwind classes safely

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  sans: ["var(--font-sans)"],
  display: ["var(--font-display)"],
}

The backend API routes for `api.courses` and `api.chat` must exactly match the `shared/routes.ts` file provided.
The frontend expects `api.chat.send.responses[200]` to return a single message object `{ id, role, content }` to append to the chat history.
