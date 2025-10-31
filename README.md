Playground Web Portfolio

Design Concept

The idea behind my project is to build an interactive digital playground — a space that represents curiosity, creativity, and play.  

When the user enters the main page, they see the word “PLAYGROUND” floating in a bright and minimal background, along with three colorful bouncing balls — pink, blue, and yellow. 

Each ball is a “portal” to a different interactive world that I created using p5.js.  
Pink Ball — The Garden （Keyboard Trigger）   
Each number key (0–9) grows a new flower on screen. This reflects how simple user input can generate creative and unpredictable results.  

Blue Ball — Bubble Party（Mouse Press）  
Generative bubbles float with randomized size, color, and fading transparency — a visual metaphor for chaos and spontaneity.  
Yellow Ball — Light Columns（Mouse Movement）  
Vertical glowing bars respond to mouse movement — minimal, meditative, and calming, providing emotional contrast with the other pages.  


Technical Process 

 Built using HTML and p5.js
 Each interactive sketch runs in a separate page using its own sketch.js
 Deployed using GitHub Pages:  
   [https://bbe0.github.io/web-portfolio]

Challenges & Solutions

1. Relative Path Confusion
   GitHub Pages handles file paths differently from local development, which caused 404 errors at first. I fixed this by using relative paths and flattening the directory structure.  

2. Multiple Sketches Conflicting 
   Originally I tried loading all sketches on the same page, which broke the scripts. I then separated them into individual HTML + JS files.  

3. First Time Using Git & Deployment
   It was my first time pushing a project from VS Code to GitHub and deploying it. I learned how to initialize a repo, set remote origin, commit, and push to gh-pages.  

Pending Issue

The pink ball on the landing page (page1) currently links to a raw p5.js sketch hosted on the p5 editor. It doesn’t load as a full webpage like page2 and page3. 

Reflection 

This project taught me not just to code with p5.js, but to design interactive experiences from concept to deployment. It reminded me that design can be playful, expressive, and imperfect — and that’s where its magic lives.  

Built with [p5.js](https://p5js.org/)
Deployed via [GitHub Pages](https://pages.github.com/)
Designed & coded by Blue