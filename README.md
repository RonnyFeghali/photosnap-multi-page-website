# Frontend Mentor - Photosnap Website solution

This is a solution to the [Photosnap Website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/photosnap-multipage-website-nMDSrNmNW). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [What I struggled with](#what-i-struggled-with)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements throughout the site

### Screenshots

#### Desktop

![](./desktop.png)

![](./desktop_02.png)

#### Tablet

![](./tablet.png)

![](./tablet_02.png)

#### Mobile

![](./mobile.png)

![](./mobile_02.png)

![](./mobile_03.png)

### Links

- Solution URL: [Add your Frontend Mentor solution URL](https://www.frontendmentor.io)
- Live Site URL: [Add your deployed site URL](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanilla JavaScript
- [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture) for responsive images
- [JSON](https://www.json.org/) data + `fetch` for dynamic content (stories grid, pricing toggle)
- HTML tables (pricing compare section)

### What I learned

This was a layout-heavy project. The biggest takeaway was knowing **when to use Grid vs Flex** — and that they often work together at different breakpoints.

**My first time working with tables.** The pricing compare section was the first time I built an HTML table. I learned the basic structure (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`), how `border-collapse` removes gaps between cells, and how to target specific cells with classes — for example, keeping the feature names left-aligned while plan columns stay centered:

```css
.compare__table .compare__feature {
  text-align: left;
}
```

**Grid for placement, Flex for flow.** On tablet, pricing cards use Grid inside each card (title/text left, price right). On desktop, the card container switches back to Flex column while the parent `.pricing-cards` uses Flex row for three cards side by side.

```css
/* Tablet — card interior */
.pricing-card {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    "title price"
    "text price"
    "cta cta";
}

/* Desktop — undo grid, stack like mobile */
@media (min-width: 1440px) {
  .pricing-cards {
    flex-direction: row;
  }

  .pricing-card {
    display: flex;
    flex-direction: column;
  }
}
```

**Diverging from the design — footer.** I intentionally moved away from the Frontend Mentor desktop footer. Their layout puts brand on the left, vertical nav links in the middle, and CTA/copyright on the right in a single row. I found that awkward on wide screens — the vertical nav felt stranded, and the fixed height fought the content.

Instead, I extended the footer layout I already liked at tablet: nav links span the full width on top with a divider, then brand (logo + social) on the left and info (CTA + copyright) on the right below. On desktop, it stays the same structure with more breathing room. It feels more balanced and consistent across breakpoints — a tradeoff I was happy to make for a portfolio piece.

**Shared edges with gutter columns.** Margins on footer grid items did not give reliable page gutters — a base `width: 100%` rule was part of the problem. Empty side columns aligned nav, brand, and info to the same left/right edges:

```css
.footer {
  grid-template-columns: 50px 1fr 1fr 50px;
  grid-template-areas:
    ". nav nav ."
    ". brand info .";
}
```

**Centering nav between logo and button.** Because the logo sits outside `.nav` in the HTML, centering the link list required a 3-column grid on the header and `display: contents` on `.nav` so the `ul` and button participate in the same grid.

**Other lessons:** BEM modifiers (`feature--reverse`, `features--page`), fixed icon box height when SVG assets differ in size, and `background-image` + `background-size: cover` for the beta CTA band.

### What I struggled with

- **Grid vs Flex** — knowing which tool to reach for, and undoing one at a higher breakpoint without leftover rules fighting the new layout (especially pricing cards)
- **Specificity and inherited styles** — base rules like `width: 100%` on footer children silently breaking margins and alignment; tablet styles still applying at desktop until explicitly overridden
- **BEM naming** — mixing `feature__featured` and `feature--featured` cost time before the stories hero layout worked
- **Responsive images** — getting `<picture>` working site-wide and understanding why DevTools still shows the mobile `src` even when a larger image is displayed
- **Beta background image** — `object-fit` on an `<img>` kept giving results that felt too cropped, stretched, or blurry; switching to `background-image` on the container was easier to control
- **Trial and error** — a lot of layout fixes came from inspecting the box model in DevTools rather than guessing, which was slow but taught me more than copy-pasting solutions

### Continued development

- Practice **CSS subgrid** for aligning content across sibling cards without fixed min-heights
- Get more comfortable deciding layout approach *before* coding (sketch grid areas first)
- Add **accessibility** polish: skip links, focus styles, reduced-motion preferences
- Explore **container queries** for component-level responsiveness

### Useful resources

- [W3Schools](https://www.w3schools.com/) - Reference I used throughout the project for grid and tables.

### AI Collaboration

I used **Cursor** (AI-assisted IDE) while building this project.

- **How I used it:** Debugging layout issues (footer gutters, header nav centering, beta image sizing), understanding Grid vs Flex tradeoffs, and step-by-step guidance when converting the pricing cards from Grid at tablet to Flex at desktop
- **What worked well:** Explaining *why* something failed (e.g. `width: 100%` on footer children blocking margins) and learning patterns like gutter columns and `display: contents`
- **What I kept human:** Design choices (custom footer layout), final CSS values, HTML structure, and deciding where to diverge from the Frontend Mentor design

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- GitHub - [@yourusername](https://github.com/yourusername)

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for the challenge design and assets
- The Frontend Mentor community for feedback and support channels
