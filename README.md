# Personal Profile & Admissions Website

A responsive, single-page student website built with **HTML5, CSS3 and vanilla JavaScript**.

## Features

- Responsive navigation with a mobile menu
- Personal introduction and profile section
- Three coloured feature cards
- Image, audio and video media sections
- Admissions information and enquiry form
- Client-side form validation
- Responsive layouts for desktop, tablet and mobile

## Run the website

1. Clone the repository:
   ```bash
   git clone https://github.com/PKwame-kuti/html-sample-website.git
   ```
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension in VS Code.

No package installation or build command is required.

## Add your own media

The audio and video players initially use short public CC0 sample clips hosted by MDN, so the controls have playable media immediately.

To use your own files:

1. Put your files in the `assets/` folder (for example, `my-audio.mp3` and `my-video.mp4`).
2. In `index.html`, change the audio `<source src="...">` to `assets/my-audio.mp3`.
3. Change the video `<source src="...">` to `assets/my-video.mp4`.

You can also replace the sample online images in `index.html` with your own image files.

## Customise the page

- Change the sample name and profile text in `index.html`.
- Update the programmes listed in the admissions form.
- Edit colours, spacing and typography in `style.css`.
- Add extra interactions in `script.js`.

## Important note about the form

The admissions form is a **front-end demonstration only**. JavaScript checks the required fields and displays a success message in the browser. It does not send an application to a university or save personal information. A real admissions system needs a secure backend and a configured submission endpoint.

## Technologies

- HTML5
- CSS3
- JavaScript (vanilla)
