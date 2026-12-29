## Summary
- What changed and why?

## Target Branch
- [ ] `dev` (feature / fix / staging)
- [ ] `prod` (release promotion from `dev`)

## Checklist
- [ ] Backend compiles & tests pass (`./mvnw -B verify` in `apps/backend`)
- [ ] Frontend type-checks (`npx tsc --noEmit` in `apps/frontend`)
- [ ] Frontend lint passes (`npm run lint` in `apps/frontend`)
- [ ] Frontend production build passes (`npm run build` in `apps/frontend`)
- [ ] New environment variables documented (if any)
- [ ] No secrets or `.env` files committed
