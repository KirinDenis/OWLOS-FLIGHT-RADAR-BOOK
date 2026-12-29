# Making the PDFs

Node 22, Edge or Chrome (its path in `BROWSER` if it is not Edge in its usual place), and the radar's repository beside this
one (or its path in `RADAR`) with the 7" twin built: `web/twin9.js`, `web/twin9.wasm`.

    node src/7in/draw.js             the dashboard's plates as lines, into src/7in/pics
    node src/7in/screens.js          the radar's own screens as outlines, into src/7in/pics
    node src/make.js 7in             both PDFs and a small picture of each page, into 7in
    node src/make.js 7in radar       one of them: radar or dashboard

Every drawing is an SVG of lines and outlines, no picture of dots, so it is sharp at any size and in print:

- `edges.js` takes the lines of a plate from its own 3D model: straight lines, arcs, circles.
- `vector.js` makes an outline of a shape of ink: the letters on the dials, the radar's screens.
- `drawing.js` puts such an SVG into a figure.
- `7in/glass.js`, `instruments.js`, `pages.js`, `setup.js` and `windows.js` draw by hand what glows or is shaded on the
  screen, and the pages only the board itself has: the WiFi and the keyboard.

The order of the chapters is in `7in/book.js`, the first page with the contents in `7in/the-cover.js`: its page numbers come by
themselves. The chapters to read are plain text, `7in/text/*.md`, and `article.js` sets them in three columns over as many
sheets as they need:

    ## A heading
    A paragraph, with [KEY] for a key on the screen and **bold** words.
    | a table | its first row is the head, empty cells: no head |
    ![What it shows](name)           a little drawing from 7in/pictures.js
    @ sky 0 THE SUN'S CLOCK          one of a window's six instruments, large, the paragraphs after it beside it

`make.js` says how much room is left at the foot of each sheet, and TOO WIDE if something stands over its edge.
