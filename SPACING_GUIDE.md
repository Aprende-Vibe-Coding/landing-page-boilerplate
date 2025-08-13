# Spacing & Layout Guide for PFP Maker

## Overview
This project uses a combination of custom CSS (globals.css), Tailwind CSS, and CSS variables. Due to global resets and typography classes, standard Tailwind spacing can be unreliable in certain contexts.

## Known Issues & Solutions

### 1. Global CSS Reset Interference

**Problem**: `globals.css` contains a universal reset that interferes with Tailwind spacing:
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```

**Solution**: Use inline styles for critical spacing instead of Tailwind classes:

```jsx
// ❌ Unreliable - may not work as expected
<div className="space-x-8 mb-6">

// ✅ Reliable - always works
<div style={{ marginRight: '2rem', marginBottom: '1.5rem' }}>
```

### 2. Typography Classes Have Built-in Margins

**Problem**: Typography classes from `globals.css` have default margins that interfere with layout:

```css
.text-body {
  margin-bottom: var(--body-spacing); /* 2rem */
}

.text-h1, .text-h2, .text-h3 {
  margin-bottom: var(--title-spacing); /* 1.5rem */
}
```

**Solutions**:
- Remove typography classes when precise spacing is needed
- Use inline `margin: 0` to override defaults
- Use specific Tailwind text classes: `text-[#a1a1aa] text-lg font-normal`

```jsx
// ❌ Has unwanted bottom margin
<p className="text-body">Some text</p>

// ✅ No unwanted margins
<p className="text-[#a1a1aa] text-lg font-normal" style={{ margin: 0 }}>Some text</p>
```

### 3. End-of-Container Spacing

**Problem**: `margin-bottom` doesn't create visible space after the last element in a container.

**Solution**: Use `padding-bottom` instead of `margin-bottom` for last elements:

```jsx
// ❌ No visible space at bottom of container
<div className="mb-6">Last element in container</div>

// ✅ Creates actual bottom space
<div style={{ paddingBottom: 'var(--card-padding)' }}>Last element</div>
```

### 4. Flex Layout Alignment Issues

**Problem**: Text elements in flex layouts may have unwanted margins causing misalignment.

**Solution**: Always reset margins and use explicit spacing:

```jsx
// ❌ Text and images might not align properly
<div className="flex items-center space-x-4">
  <p className="text-body">Text</p>
  <div>Images</div>
</div>

// ✅ Perfect alignment
<div className="flex items-center">
  <p className="text-lg" style={{ margin: 0, marginRight: '2rem' }}>Text</p>
  <div>Images</div>
</div>
```

### 5. Button Padding Issues

**Problem**: Tailwind padding classes (`px-4`, `py-2`, etc.) don't work on buttons due to global CSS reset.

**Solution**: Use inline padding styles instead of Tailwind classes:

```jsx
// ❌ Padding doesn't apply due to global reset
<button className="px-6 py-3 border rounded-lg">Button</button>

// ✅ Reliable inline padding
<button 
  className="border rounded-lg"
  style={{ padding: '0.75rem 1.5rem' }}
>
  Button
</button>
```

## CSS Variables Reference

Use these CSS variables for consistent spacing:

```css
/* From globals.css :root */
--section-spacing: 5rem;     /* 80px - for major sections */
--card-padding: 2rem;        /* 32px - for card internals */
--title-spacing: 1.5rem;     /* 24px - after titles */
--body-spacing: 2rem;        /* 32px - after body text */
--card-spacing: 1.5rem;      /* 24px - between cards */
```

## Best Practices

### Spacing Approach Priority:
1. **First try**: Tailwind classes (`mb-6`, `space-x-4`, `p-8`)
2. **If issues occur**: Switch to inline styles with CSS variables
3. **For critical alignment**: Always use inline styles

### End-of-Page Spacing:
Always add important bottom padding to the last section:
```jsx
<section style={{ paddingBottom: 'var(--section-spacing)' }}>
  Last content on page
</section>
```

### Card Styling:
Use existing `.card` class or match its properties:
```jsx
// Use existing card class
<div className="card">

// Or match manually
<div className="bg-[#2a2a2a] rounded-lg border border-[#374151] p-8">
```

## Instructions for AI Assistants

When working on this project:

1. **Spacing Issues**: If Tailwind spacing classes don't work as expected, immediately switch to inline styles using CSS variables
2. **Text Alignment**: Always use `margin: 0` inline style when precise text positioning is needed
3. **Last Elements**: Use `paddingBottom` instead of `marginBottom` for last elements in containers
4. **Consistency**: Reference existing components (Features.tsx, FAQ.tsx) for spacing patterns
5. **Testing**: If spacing changes don't appear, it's likely due to CSS interference - use inline styles

### Common Fixes:
```jsx
// Text spacing issues
style={{ margin: 0, marginRight: '2rem' }}

// End-of-container spacing
style={{ paddingBottom: 'var(--card-padding)' }}

// End-of-page spacing  
style={{ paddingBottom: 'var(--section-spacing)' }}

// Button padding issues
style={{ padding: '0.75rem 1.5rem' }}
```

## File Structure Context

- `src/app/globals.css`: Contains CSS variables, resets, and typography classes
- `src/components/`: Reference existing components for spacing patterns
- Typography classes: `.text-hero`, `.text-h1`, `.text-body` etc. have built-in margins
- Button classes: `.btn-primary`, `.btn-secondary` are reliable

## Examples

### Working Patterns from Existing Components:

**Features.tsx** - Uses `.card` class effectively:
```jsx
<div className="card">
  <div className="feature-wrap">
    <div className="mb-6">Icon</div>
    <h3 className="text-h3 text-white">Title</h3>
    <p className="text-body">Description</p>
  </div>
  <img className="w-full mt-auto" />
</div>
```

**Page.tsx** - Section spacing:
```jsx
<section className="section-spacing bg-[#1a1a1a] flex items-center justify-center">
  <CTA2 />
</section>
```

---

*Always prioritize inline styles over Tailwind classes when spacing precision is critical.* 