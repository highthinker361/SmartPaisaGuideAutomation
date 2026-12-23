# Smart Paisa Guide Header Navigation Test Plan

## Application Overview

Verify only the Smart Paisa Guide site header navigation on fresh page loads, including desktop links, the brand link and Start Learning CTA, and responsive mobile menu behavior and destinations. Use desktop viewport 1280x720 and mobile viewport 390x844.

## Test Scenarios

### 1. Header Navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Desktop header links navigate to their matching pages

**File:** `tests/header-navigation/desktop-links.spec.ts`

**Steps:**
  1. Start on a fresh page at https://smartpaisaguide.in/ with a 1280x720 viewport. Click the Smart Paisa Guide brand link.
    - expect: The browser navigates to /index.html and displays the home page title.
  2. Return to the fresh home page before each click. Click Home, Learn, Calculators, Blog, About, and Contact from the header, one at a time.
    - expect: Each link navigates to its matching route: /index.html, /pages/learn.html, /pages/calculators.html, /pages/blog.html, /pages/about.html, and /pages/contact.html.
    - expect: Each destination loads successfully and displays a page title appropriate to the selected destination.
    - expect: The links are available from the desktop header and do not resolve to similarly named footer links.

#### 1.2. Desktop Start Learning CTA navigates to Learn

**File:** `tests/header-navigation/start-learning-cta.spec.ts`

**Steps:**
  1. Start on a fresh page at https://smartpaisaguide.in/ with a 1280x720 viewport. Click the Start Learning CTA in the header.
    - expect: The browser navigates to /pages/learn.html.
    - expect: The Learn page loads successfully and displays its expected title.

#### 1.3. Mobile menu opens and closes accessibly

**File:** `tests/header-navigation/mobile-menu-toggle.spec.ts`

**Steps:**
  1. Start on a fresh page at https://smartpaisaguide.in/ with a 390x844 viewport.
    - expect: The brand link and menu button are visible in the header.
    - expect: The six primary navigation links are initially hidden.
  2. Activate the menu button using keyboard focus and Enter or Space.
    - expect: The six primary links Home, Learn, Calculators, Blog, About, and Contact become visible in the header.
    - expect: The menu button exposes an expanded state of true while the menu is open.
  3. Press Escape while the mobile menu is open.
    - expect: The menu closes and the primary navigation links become hidden.
    - expect: The menu button exposes an expanded state of false.
  4. Open the menu again and activate the menu button once more.
    - expect: The menu closes and the primary navigation links become hidden.

#### 1.4. Mobile primary navigation reaches the correct destinations

**File:** `tests/header-navigation/mobile-destinations.spec.ts`

**Steps:**
  1. For each link, start from a fresh page at https://smartpaisaguide.in/ with a 390x844 viewport, open the mobile menu, then select Home, Learn, Calculators, Blog, About, or Contact.
    - expect: Each selection navigates to its matching route: /index.html, /pages/learn.html, /pages/calculators.html, /pages/blog.html, /pages/about.html, or /pages/contact.html.
    - expect: The selected destination loads successfully and displays a page title appropriate to that destination.
    - expect: Navigation targets are selected from the header menu, not duplicate links elsewhere on the page.
