# StudentHub — Day 14 Angular

A small, polished Angular project demonstrating **Component Communication**.

## Topics
- Parent → Child using `@Input()`
- Child → Parent using `@Output()` and `EventEmitter`
- Modern `input()` and `output()` APIs
- Event payloads via `$event`

## Run
Requires Node.js compatible with Angular 20.

```bash
npm install
npm start
```
Open `http://localhost:4200`.

## Structure
- `src/app/app.*`: parent component
- `src/app/action-button/*`: reusable child with traditional `@Input` / `@Output`
- `src/app/student-card/*`: child with modern `input()` / `output()`

Buttons only update the status message; no database or API calls are performed.


## Extra practice: Angular Signals Basics

The same dashboard now includes a **Reactive Counter** section. It demonstrates:

- `signal(0)` — store a reactive count.
- `count()` — read its current value in TypeScript or the template.
- `count.update(value => value + 1)` — increase using the previous value.
- `count.set(0)` — reset the count.
- `computed(() => count() * 2)` — derive a double value automatically.
- `effect(() => console.log(...))` — log the count when Angular runs the effect after changes.

**Files changed:** `src/app/app.ts`, `src/app/app.html`, `src/app/app.css`.

The original `@Input`, `@Output`, `EventEmitter`, `input()` and `output()` examples remain intact. The counter is a Day 14 extension, not a new project.

### Suggested Git commit

```bash
git add src/app/app.ts src/app/app.html src/app/app.css README.md
git commit -m "Add Angular Signals counter to Day 14 dashboard"
git push
```
