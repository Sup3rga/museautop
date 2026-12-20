## Security
- Parameterized queries only. Never concatenate SQL with user input.
- Validate all user input (Zod/Joi) before use.
- Never hardcode secrets. Use env vars.
- Hash passwords with argon2id or bcrypt (cost 12).
- Sanitize output for HTML (XSS).

## Code style
- Prefer explicit over clever. No nested ternaries.
- No premature abstraction — 3 similar lines > a helper.
- Name variables by intent, not type.
- Keep functions under 30 lines.   
## Session
- Ne pas expliquer. Juste écrire les fichiers.
- Ne lire QUE les fichiers à modifier. Pas de scan du projet.
- Build une seule fois à la fin de la phase, pas après chaque fichier.   
