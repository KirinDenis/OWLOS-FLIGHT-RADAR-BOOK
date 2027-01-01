# Making the PDFs

Node 22, Edge or Chrome (its path in `BROWSER` if it is not Edge in its usual place), and the radar's repository beside this
one (or its path in `RADAR`) with the twins of the site built into its `web`: `twin9` for the 7", `twin1` for the CYD, `twin4` for the round boards, `twin5` for the e-paper. For all but the
7" emscripten too, its folder in `EMSDK`.

    node src/7in/draw.js             the dashboard's plates as lines, into src/7in/pics
    node src/7in/screens.js          the radar's own screens as outlines, into src/7in/pics
    node src/make.js 7in             both PDFs, and the drawing of each one's first page as a picture, into 7in
    node src/make.js 7in radar       one of them: radar or dashboard

    node src/record.js 1 2           two twins, the 2.8" and the 3.5", that tell what they draw
    node src/inked.js cyd            they are worked like the boards, and their screens go into src/cyd/pics
    node src/inked.js cyd sky set    some of the jobs only, their names are in cyd/screens.js
    node src/cyd/draw.js             the plates of its dashboard as lines, into src/cyd/pics
    node src/make.js cyd             both PDFs, and the drawing of each one's first page as a picture, into cyd

    node src/record.js 4 5           the same for the round boards and the e-paper
    node src/inked.js round          their screens, into src/round/pics; and so on with paper
    node src/round/draw.js           the plates of their dashboards
    node src/make.js round           their PDFs

    node src/banner.js               the banner of the README, banner.png, from the drawings of all the books

Every drawing is an SVG of lines and outlines, no picture of dots, so it is sharp at any size and in print:

- `panel.js` opens the site with a pretend board and puts its dashboard on paper, `site.js` is that site. `draw.js` of each
  folder says which plates, and what their dials are to show.
- `edges.js` takes the lines of a plate from its own 3D model: straight lines, arcs, circles.
- `vector.js` makes an outline of a shape of ink: the letters on the dials, the radar's screens.
- `drawing.js` puts such an SVG into a figure.
- `7in/glass.js`, `instruments.js`, `pages.js`, `setup.js` and `windows.js` draw by hand what glows or is shaded on the
  screen, and the pages only the board itself has: the WiFi and the keyboard.
- The small boards draw with lines and letters, so nothing has to be traced: `record.js` builds a twin that writes down every
  line, circle and word it draws, `inked.js` works it and keeps the lists, `strokes.js` and `cyd/screen.js` make them into ink on
  paper.
- `the-hands.js`, `typed.js`: what is alike in the books of both dashboards.

The order of the chapters is in `book.js` of each folder. The first page with the contents is `the-cover.js`: its page numbers
come by themselves. The chapters to read are plain text, `7in/text/*.md`, and `article.js` sets them in three columns over as
many sheets as they need. The CYD has the same ones: `cyd/the-reading.js` says what is different there, and stops if a
sentence it changes is no longer in the text. `round/the-reading.js` and `paper/the-reading.js` go on from there. `reading.js` does
it, and `plates.js` is what the sheets of the dashboards' panels have alike.

    ## A heading
    A paragraph, with [KEY] for a key on the screen and **bold** words.
    | a table | its first row is the head, empty cells: no head |
    ![What it shows](name)           a little drawing from 7in/pictures.js
    @ sky 0 THE SUN'S CLOCK          one of a window's six instruments, large, the paragraphs after it beside it

`make.js` says how much room is left at the foot of each sheet, and TOO WIDE if something stands over its edge.
