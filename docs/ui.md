# UI Coding Standards

## Component Library

**Only shadcn/ui components may be used for UI in this project.**

Do not create custom components. Every UI element — buttons, inputs, cards, dialogs, badges, tables, etc. — must come from the shadcn/ui library. If a required component is not yet installed, add it via the CLI:

```bash
npx shadcn@latest add <component-name>
```

Browse available components at [https://ui.shadcn.com/docs/components](https://ui.shadcn.com/docs/components).

## Date Formatting

All date formatting must use [date-fns](https://date-fns.org/). Do not use `Date.toLocaleDateString()`, `Intl.DateTimeFormat`, or any other formatting approach.

### Required Format

Dates displayed to the user must follow this pattern:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2026
4th Jun 2024
```

This is achieved with the `do MMM yyyy` format token in date-fns:

```ts
import { format } from "date-fns";

format(new Date("2025-09-01"), "do MMM yyyy"); // "1st Sep 2025"
format(new Date("2025-08-02"), "do MMM yyyy"); // "2nd Aug 2025"
format(new Date("2026-01-03"), "do MMM yyyy"); // "3rd Jan 2026"
format(new Date("2024-06-04"), "do MMM yyyy"); // "4th Jun 2024"
```

### Installation

```bash
npm install date-fns
```
