# CLAUDE.md – JobPortal Project Instructions

## 1. Project Overview

JobPortal is a job recruitment platform connecting job seekers and recruiters.

The platform supports:

- Candidate registration and profile management.
- Recruiter registration and company management.
- Job creation and management.
- Job applications.
- Candidate search and recruitment.
- Subscription plans and payments.
- Featured Candidate functionality.
- Admin dashboard and platform management.

## 2. Technology Stack

### Backend

- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- REST APIs
- MySQL
- Maven

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack Query
- Axios

## 3. General Development Rules

- Always inspect existing code before making changes.
- Follow the existing project architecture and coding conventions.
- Write clean, maintainable, reusable and production-ready code.
- Avoid unnecessary abstractions and overengineering.
- Do not duplicate existing functionality.
- Do not introduce unnecessary dependencies.
- Do not modify unrelated files.
- Prefer existing utilities, hooks, components and services.
- Maintain consistency across the application.
- Use meaningful variable, function and class names.
- Handle errors properly.
- Consider security, performance and scalability.
- Do not assume existing functionality; verify it in the codebase.

## 4. Backend Development Rules

- Follow layered architecture.
- Keep controllers thin.
- Put business logic inside service classes.
- Use repositories for database operations.
- Use DTOs for API requests and responses.
- Do not expose JPA entities directly through REST APIs.
- Use proper validation annotations.
- Use centralized exception handling.
- Use meaningful HTTP status codes.
- Follow REST API naming conventions.
- Use transactions where necessary.
- Avoid unnecessary database queries.
- Use pagination for large datasets.
- Follow existing entity relationships and fetch strategies.
- Use enums for predefined statuses and types.
- Never hardcode sensitive configuration values.

### Naming Conventions

- Entity: `User`, `Job`, `Subscription`
- Repository: `UserRepository`
- Service: `UserService`
- Service Implementation: `UserServiceImpl`
- Controller: `UserController`
- Request DTO: `CreateJobRequest`
- Response DTO: `JobResponse`

## 5. Frontend Development Rules

- Use functional React components.
- Use TypeScript strictly.
- Avoid `any` wherever possible.
- Follow the existing feature-based folder structure.
- Keep components small and reusable.
- Separate API calls from UI components.
- Use existing custom hooks for API operations.
- Use TanStack Query for server state.
- Use Axios through the existing configured instance.
- Use reusable form components and validation.
- Follow existing shadcn/ui component patterns.
- Use Tailwind CSS for styling.
- Ensure responsive layouts.
- Handle loading, error and empty states.
- Avoid unnecessary useEffect and useState.
- Do not duplicate API logic across components.

### Naming Conventions

- Components: `JobCard.tsx`
- Hooks: `useJobs.ts`
- Types: `job.types.ts`
- Utilities: `formatDate.ts`
- API files: `job.api.ts`

## 6. Authentication and Authorization

- Follow the existing authentication implementation.
- Never bypass authentication checks.
- Enforce role-based authorization.
- Respect user roles such as CANDIDATE, RECRUITER and ADMIN.
- Never trust frontend authorization alone.
- Validate permissions on the backend.
- Protect sensitive user information.
- Do not expose passwords, tokens or private information in logs.

## 7. Database Rules

- Follow existing entity relationships.
- Use appropriate column types and constraints.
- Avoid unnecessary schema changes.
- Use proper indexes where beneficial.
- Maintain data integrity.
- Never delete or modify production data.
- Consider migration compatibility before changing entities.

## 8. Subscription and Payment Rules

- Maintain consistency between plans, subscriptions and payments.
- Never trust payment amounts received from the frontend.
- Verify payments on the backend.
- Follow the existing payment gateway integration.
- Store currency using ISO 4217 currency codes, such as INR and USD.
- Handle payment failures and duplicate callbacks safely.
- Ensure subscription validity and status are calculated consistently.

## 9. Security Rules

- Never hardcode API keys, secrets or passwords.
- Never commit `.env` files or credentials.
- Validate all user inputs.
- Prevent unauthorized access to resources.
- Follow secure password handling practices.
- Avoid exposing internal exceptions to API consumers.
- Apply appropriate CORS and CSRF configurations.

## 10. Code Modification Workflow

Before implementing any feature:

1. Understand the existing requirement.
2. Inspect related frontend and backend files.
3. Understand existing architecture and data flow.
4. Identify reusable components and existing functionality.
5. Plan the minimum necessary changes.
6. Implement the changes consistently.
7. Check for compilation and TypeScript errors.
8. Review potential regressions.
9. Summarize modified files and explain important changes.

## 11. Important Restrictions

- Do not rewrite existing modules unnecessarily.
- Do not change API contracts without a requirement.
- Do not rename existing classes, methods or properties without a valid reason.
- Do not remove existing functionality.
- Do not generate duplicate components or services.
- Do not install packages without a clear need.
- Do not make assumptions about business logic.
- Ask for clarification when an important requirement is ambiguous.

## 12. Expected Response Format

After completing a development task, provide:

1. What was implemented.
2. Files created or modified.
3. Important technical decisions.
4. Any API or database changes.
5. Any remaining issues or required manual steps.

## Final Principle

Treat JobPortal as a production-grade recruitment platform.

Prioritize correctness, security, maintainability, scalability and consistency over unnecessary complexity.

Always understand the existing codebase before modifying it.
