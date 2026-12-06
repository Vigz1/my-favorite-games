# My Favorite Games

![My Favorite Games Website Preview](images/website-preview.png)

A simple three-page website showcasing some of my favorite video games.

## About

This website is a collection of some of my favorite video games. It includes information about the games I enjoy and a contact form for visitors to send game recommendations or messages.

## Pages

- **Home:** Introduces the website and highlights three favorite games.
- **About:** Explains my gaming interests and why I enjoy these games.
- **Contact:** Includes a form where visitors can send their name, email, and message.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Git
- GitHub
- Vercel

## CSS Design Notes

- Background: Light gray (#f4f4f4).
- Cards: White backgrounds with rounded corners, subtle borders, and shadows.
- Typography: Arial font with different heading sizes and colours.
- Spacing: Margin and padding are used to improve readability.

### CSS Box Model

The CSS box model consists of content, padding, border, and margin. Padding creates space inside an element, while margin creates space outside it.

## Flexbox vs. CSS Grid

I use Flexbox when I want to arrange items along one main direction, such as navigation links in a row. I use CSS Grid when I want to organise items into both rows and columns, such as a gallery of game cards.

## Responsive Design Testing

I tested the website at different viewport widths using Chrome DevTools.

| Viewport | Description | Result |
|---|---|---|
| 375px | Mobile layout | Passed |
| 768px | Tablet layout | Passed |
| 1366px | Desktop layout | Passed |


## JavaScript Features

### Game Search and Filtering
- Search games by title as users type.
- Filter games by genre.
- Combine search and genre filters.

### Interactive Game Cards
- Expand and collapse individual game details.

### Random Game Picker
- Select a random game from the featured games.
- Display the selected game to the visitor.

### Form Validation
- Validate name, email, and message fields.
- Display specific error messages when fields are invalid.
- Validate input as users type.
- Automatically clear error messages when fields become valid.
- Prevent form submission when required fields are invalid.
- Display a success message after successful validation.
- Reset the form after successful validation.

**Note:** The contact form currently performs client-side validation only. It does not send or store submitted messages.

## JavaScript Debugging Exercise

- **Bug:** The game count stopped appearing on the homepage.
- **Cause:** JavaScript was selecting an incorrect element ID (`game-count-missing`) instead of `game-count`.
- **Investigation:** Checked the homepage and inspected the JavaScript selector.
- **Fix:** Restored the correct ID (`game-count`).
- **Lesson:** Not all bugs produce console errors. Some are identified by observing unexpected page behaviour.

## How to Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in your browser, or use the Live Server extension in VS Code.

## Links

- **Live Website:** https://my-favorite-games-nine.vercel.app/
- **GitHub Repository:** https://github.com/Vigz1/my-favorite-games

## Project Demonstration

Watch the 3–5 minute project walkthrough:

[Watch Module 11 Demo](demo/module-11-demo.mp4)

## Author

Created by Francis Akabogu as part of my AI Frontend Web Development learning journey.

## Accessibility

- Added alternative text to game images.
- Used labels associated with form inputs.
- Included visible keyboard focus indicators for interactive elements.
- Added form validation messages to help users identify errors.
- Used semantic HTML elements to organise page content.

## Improvements

- Fixed JavaScript execution on pages without a contact form.
- Improved mobile navigation spacing and link sizing.
- Reviewed page layouts across mobile, tablet, and desktop screens.
- Tested interactive features and checked the browser console for errors.