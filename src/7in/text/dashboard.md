## Why it looks like a cockpit

One could have made a page of boxes to tick. But a radar is a machine, and a machine wants to be handled. The people who build cockpits have thought for a hundred years about how to make a switch that one understands without reading: where a lever points, there it is. A lamp says whether it holds. What is dangerous has a cover. What belongs together stands together. All this is here too, and after a few minutes the hand goes to the right place by itself.

There is nothing you can break by turning things. The only two that go deeper, FLASH and FORGET, are under covers, and even they leave your WiFi, your home and your settings on the board as they are.

## What happens when you turn a knob

The page sends one short line through the cable: this setting, that value. The board does it, writes it into its own memory and says back how it stands now. Only then is it true. The live screen beside it runs the same program as the board and gets the same line, so both show the same.

It works the other way round as well. Put your finger on the board and change something there, and the switch on the page goes along. It does not matter who was the last one: **the board is always right**, the page follows.

So you need no key to save anything. And when you pull the cable out, the radar goes on with everything you have set.

## What goes over the internet, and what does not

The page itself comes from the internet. What you turn on the dashboard goes through the cable, from your browser straight to the board. Your WiFi password goes that way too, and it only goes in: the board tells the page the names of its networks, never a password.

A place you type at HOME or SHIPS AT has to be looked up, so its name goes to OpenStreetMap. And the site counts how often it is opened and how often a board is flashed, with the country and the kind of board: no name, no home, no address. Whether your own radar is on that map of countries, you say with COUNT ME on the plate DATA.

## Why only Chrome or Edge

A page is normally not allowed to touch anything plugged into your computer, and that is a good thing. For a USB port there is one exception. The browser asks you which device it is, and gives the page that one and no other. Chrome and Edge can do this on a computer, so take one of the two. From a phone it does not work.

Only one program at a time can have the port. If another window or another tool holds it, the page gets no answer. Close that one first.

## The alerts at the left, and what to do

| It lights | What it is | What to do |
| SOS 7700 | a plane near you sends an emergency code | click the plane and look. You cannot help it, others do that already |
| NO DATA | no WiFi, or no server answers | look at the needle of WIFI under it. High: wait, a server is down. Low: move the radar |
| STORM | gusts from 75 km/h or thunder within 12 hours | bring in what can fly away |
| PRESSURE | it rises or falls by 6 hPa within 12 hours | expect other weather, and perhaps a headache |
| AIR | poor or worse | windows shut, run another day |

MASTER CAUTION blinks when one of them comes. A press on it means "I have seen it", as in a real cockpit: it is quiet then, and the lamp below stays lit until the thing itself is over. It blinks again only for something new.

The board has its own lamp beside the time. What may light that one, and for how long, is set on the plate ALARM.

## Three things that make it darker

**BACKLIGHT** is how bright the screen is, always. **NIGHT** is another brightness for the time from dusk till dawn. It cannot be brighter than BACKLIGHT, so if you pull that down, NIGHT comes down with it. Of the two little lamps the one is lit that counts at the moment. By day you can pull NIGHT as long as you like, and you see nothing of it before the evening.

**DIMS BY** is how the board does it. As it comes out of the box, its light behind the glass is always fully on, and no program can reach it. With **PICTURE** the radar paints everything darker instead. It needs no wire, and it looks well, only black still glows a little in a dark room. Those who solder a wire from the pin AD, which is GPIO 6, to the dimmer of the light can choose **GPIO 6**. Then the light itself goes down, black is black, and the board takes less current.

Choose GPIO 6 without that wire, and nothing changes any more, wherever you pull the slider. For this there is the lamp CHECK GPIO 6. If it is lit and the screen stays bright, go back to PICTURE.

## The dials on the plate BOARD

**KB FREE** is the room left in the chip's own memory, the fast and small one. It goes up and down all the time, for each answer from a server needs some room for a moment.

**MB FREE** is the large memory beside the chip. The map and the pictures live there, so there is less of it once a map has come in.

**A SECOND** is how many pictures the board draws in a second. The more, the smoother the beam goes round. It falls for a moment when a map is being unpacked or a big answer is read.

**HOURS** is how long the radar ran the last time, before it was started again. A small figure, although nobody pulled the plug, means that it starts by itself: that is worth telling us.

None of them needs to be watched. They are for the day when something is odd: write them down and tell us with the version, that helps a lot.

## The dial on the plate DATA

ANSWER is how many seconds the server took for the last answer. Under one second is good, two are bearable. When the needle goes far to the right, it is either the WiFi or the server, and you can tell which: if the needle of WIFI at the left is high, it is the server. The four lamps under it say who is being asked just now: planes, ships, weather, map.

IN and OUT count what came and what went since the radar was switched on. It goes out in small questions and comes in as large answers. On a mobile line with a limit it is good to know that the map is the largest part, and that it comes only once.

## The look of the dashboard is your own

The four colours, day or night, the sound and the size belong to the page and not to the board. The browser remembers them. If two people use the same radar from two computers, each has their own.

**The night look** is for the evening: dark plates, lit letters, as in a cockpit when the lamps are out. It has nothing to do with NIGHT, which is about the board.

**The sound** is there because a switch without a click does not feel like one. If it disturbs somebody, one press and it is silent.

**2 ACROSS** puts two plates side by side on a wide screen.

## More than one radar

Several boards can be connected at once, each on its own cable. Each one has its own dashboard under its own live screen. Give them names, with RENAME, or you will wonder which one you have just turned upside down. They share one internet address, so if there are many, the free servers may ask for a little patience: that is the 429 in MESSAGES.

## What the figures mean

What a knot is, why the pressure has three units, what falling pressure foretells, how to read a ship's lights and why the WiFi is weak behind that wall: all this is told in the other book, the one about the radar itself. It is the same there and here.
