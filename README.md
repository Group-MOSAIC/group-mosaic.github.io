# MOSAIC Lab Website — Editing Guide

## Quick Start
1. Open `index.html` in your browser to preview
2. Edit any `.html` file in a text editor (VS Code recommended)
3. Look for ✏️ comments — they show exactly what to change

## File Structure
```
mosaic-lab-website/
├── index.html          ← Homepage (slideshow + about + highlights)
├── people.html         ← Team members
├── research.html       ← Research areas
├── publications.html   ← Papers list
├── gallery.html        ← Photo gallery
├── news.html           ← News timeline
├── teaching.html       ← Courses
├── contact.html        ← Address, map, join us
├── css/style.css       ← All styling (colors at the top!)
├── js/main.js          ← Slideshow + mobile menu
├── images/             ← Slideshow images (1400×500px)
├── img/                ← People photos (300×300px square)
└── thumbs/             ← Research + gallery thumbnails (600×400px)
```

## How to Replace Placeholder Images
The site ships with `.svg` placeholder images. To use your real photos:

1. Save your photo as `.jpg` or `.png` in the correct folder
2. In the HTML file, change the `src` attribute, for example:
   - Change: `src="images/slide-1.svg"`
   - To:     `src="images/slide-1.jpg"`

### Image sizes:
- **Slideshow** (images/): 1400×500px, landscape
- **People** (img/): 300×300px, square crop
- **Research/Gallery** (thumbs/): 600×400px, landscape

## How to Change Colors
Open `css/style.css` and edit the CSS variables at the very top:
```css
--color-primary: #1B4965;        /* Main brand color */
--color-accent: #62B6CB;         /* Highlights & buttons */
--color-accent-warm: #E8A87C;    /* Tags & badges */
```
Change these 3 values and the entire site updates automatically.

## How to Add Content

### Add a team member (people.html)
Copy this block and paste it inside the appropriate `<div class="people-grid">`:
```html
<div class="person-card">
  <img src="img/new-person.jpg" alt="Name" class="person-photo">
  <h3 class="person-name">Full Name</h3>
  <div class="person-role">PhD Student</div>
  <p class="person-bio">Research topic description</p>
  <div class="person-links">
    <a href="#">Scholar</a>
    <a href="#">GitHub</a>
  </div>
</div>
```

### Add a publication (publications.html)
Copy this block and paste it in the `<div class="pub-list">`:
```html
<div class="pub-item">
  <div class="pub-year">2026</div>
  <div>
    <div class="pub-title">Your Paper Title</div>
    <div class="pub-authors">Author A, Author B, PI Name</div>
    <div class="pub-journal">Journal Name, Year, Volume, Pages</div>
    <div class="pub-links">
      <a href="https://doi.org/...">DOI</a>
      <a href="path/to/paper.pdf">PDF</a>
    </div>
  </div>
</div>
```

### Add a news item (news.html)
Copy this block and paste it at the **top** of `<div class="news-timeline">`:
```html
<div class="news-item">
  <span class="card-date">Month Year</span>
  <h3>News Title</h3>
  <p>Description of the news.</p>
</div>
```

### Add a gallery photo (gallery.html)
```html
<div class="gallery-item" data-caption="Your caption here">
  <img src="thumbs/your-photo.jpg" alt="Description">
</div>
```

### Add a course (teaching.html)
```html
<div class="course-item">
  <div class="course-code">CH XXX</div>
  <h4 class="course-title">Course Name</h4>
  <p class="course-meta">Semester · Schedule · Room</p>
  <p style="margin-top: 0.75rem; color: var(--color-text-light); font-size: 0.95rem;">
    Course description here.
  </p>
</div>
```

## Deployment

### Option A: GitHub Pages (free, recommended)
1. Create a GitHub repository
2. Push all files to the `main` branch
3. Go to Settings → Pages → Source: `main` branch
4. Your site will be live at `https://yourusername.github.io/repo-name/`

### Option B: IIT Gandhinagar server
Upload all files to your web-accessible directory on the campus server. The site is pure HTML/CSS/JS — no build step, no server-side code needed.

## Tips
- Always test on mobile (resize your browser window)
- The navigation bar highlights the current page via `class="active"` on the link
- When adding a new page, remember to update the nav on ALL pages
- Compress images before uploading (use tinypng.com or squoosh.app)
