Image Editor
A modern, high-performance image editing application built with vanilla JavaScript. This tool provides a sleek dark-mode interface for real-time photo manipulation using native browser technologies.

🌐 Live Demo
Experience the editor in action:

[Coming Soon]

🚀 Key Features
Real-time Image Filtering: Adjust Brightness, Contrast, Saturation, Blur, Hue, and more with instant visual feedback.

Professional Presets: One-click filters like Vintage, Noir, and Cyberpunk to quickly transform your photos.

Custom Save Functionality: Export your edited creations as high-quality PNGs with custom filenames.

Responsive Dark UI: Designed with a focus on usability, featuring custom-styled sliders and glassmorphism elements.

🛠️ Technical Implementation
HTML5 Canvas API
The core of this application is the HTML5 Canvas. Unlike standard CSS filters applied to an <img> tag, using a Canvas allows for a more "baked-in" approach. Every time a slider is moved:

The canvasCTx.filter property is updated with a concatenated string of all active filters.

The canvas is cleared using clearRect() to ensure transparency (opacity) works correctly.

The image is redrawn, applying the filter stack directly to the pixels.

Event Bubbling & Delegation
To keep the code modular and performant, this project utilizes Event Bubbling. Instead of attaching individual event listeners to every preset button, a single listener is attached to the parent .preset container.

When a button is clicked, the event "bubbles" up to the parent.

The parent identifies which button was clicked via event.target.id.

This significantly reduces memory overhead and makes it easier to add new presets dynamically.
