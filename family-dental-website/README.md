# Family Dental Clinic website

Plain HTML, CSS and JavaScript. No build step: open `index.html` in a browser, or upload the folder to any web host.

- `*.html`: the ten pages. The header and footer are repeated in each one, so change them in all ten.
- `css/site.css`: shared styles. Most styling is inline in the pages, as in the design.
- `js/components/`: the interactive parts. A page uses one with `<div data-component="Plan" data-mode="arch">`. To change its wording, edit the component file; the copy inside the page is only what shows before JavaScript runs.
- `js/vendor/htm-preact.js`: Preact and htm, bundled locally.
- `images/`: clinic photos.
- `design-source/`: the original files from the design canvas, for reference. Do not upload this folder.

The enquiry form opens WhatsApp with the message filled in; nothing is sent to or stored on a server.
Fonts load from Google Fonts.
