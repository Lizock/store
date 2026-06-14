# My Spec

Here are the complete Cursor instructions for the pet shop:

# Cursor Instructions: Cozy Pet Shop Web App

## Tech Stack

- React (Vite)
- Tailwind CSS
- Google Fonts: Nunito + Quicksand
- No backend — all data static in pets.js

---

## Design System

### Color Palette

- Background: `#FFF5F8` (soft blush)
- Sidebar: `#FDE8F0` (light rose)
- Accent / CTA: `#F4A7C3` (bubblegum pink)
- Secondary accent: `#B5E8D5` (mint green)
- Card background: `#FFFFFF` with `#F9D7E8` border
- Text primary: `#4A3040` (dusty plum)
- Text secondary: `#9E7A8A`

### Typography

Nunito (display) + Quicksand (body) — rounded, friendly, storybook feel

### Aesthetic

Rounded corners everywhere (`border-radius: 16px+`), soft drop shadows, pastel badges, no hard edges

---

## App Structure

```text
/src
  /components
    Sidebar.jsx
    PetCard.jsx
    PetGallery.jsx
    SortBar.jsx
  /data
    pets.js
  /pages
    HomePage.jsx
  App.jsx
```

---

## Pet Data Schema (`pets.js`)

```js
{
  id: 1,
  name: "Mochi",
  type: "kitten",        // kitten | puppy | bunny | hamster
  breed: "Scottish Fold",
  age: "8 weeks",
  color: "cream with grey patches",
  price: 320,
  image: "/images/mochi.png"
}
```

Generate at least **5–6 pets per type** (kitten, puppy, bunny, hamster) for **20–24 total**.

---

## Layout

```text
┌─────────────────────────────────────────────┐
│  🐾 Petal Pet Shop          [nav/logo]       │
├──────────────┬──────────────────────────────┤
│              │  [SortBar: sort by dropdown] │
│   Sidebar    │                              │
│              │  ┌──────┐ ┌──────┐ ┌──────┐ │
│  • All Pets  │  │ Card │ │ Card │ │ Card │ │
│  • Kittens   │  └──────┘ └──────┘ └──────┘ │
│  • Puppies   │                              │
│  • Bunnies   │                              │
│  • Hamsters  │                              │
└──────────────┴──────────────────────────────┘
```

---

# Components

## Sidebar.jsx

### Filter Buttons

- All Pets
- Kittens
- Puppies
- Bunnies
- Hamsters

### Icons

- Cat
- Dog
- Rabbit
- Hamster

### Active State

- Filled bubblegum pink
- White text

### Inactive State

- White button
- Plum text

---

## SortBar.jsx

Sort by:

- Name (A–Z)
- Age (youngest first)
- Price (low→high / high→low)
- Color (A–Z)
- Breed (A–Z)

Sits at the top of the gallery area.

---

## PetCard.jsx

### Card Contents

- Cartoon pet image (square, rounded, fills top of card)
- Pet name (bold, display font)
- Type badge (e.g. `"Kitten"` with icon)
- Breed, Age, Color as small labeled rows
- Price prominently at bottom in pink

### Hover Effect

- Lift shadow effect

---

## PetGallery.jsx

### Grid Layout

- 3 columns desktop
- 2 columns tablet
- 1 column mobile

### Empty State

```text
No pets found 🐾
```

---

## Pet Images

### Style Requirements

- Cartoon/illustrated style only
- Not photographic
- Soft, rounded, storybook aesthetic

### Storage Location

Store illustrated PNGs in:

```text
/public/images/
```

---

## State Management

```js
const [activeFilter, setActiveFilter] = useState("all");
const [sortBy, setSortBy] = useState("name");

const filteredPets = pets
  .filter(p => activeFilter === "all" || p.type === activeFilter)
  .sort((a, b) => { /* sort logic per sortBy */ });
```

---

## Nice-to-Haves

### Detail Modal

Clicking a pet card opens a detail modal.

### Animations

Animated card entrance on filter change.

### Branding

Paw-print favicon 🐾 