## The way of one plane

![From the plane to your table](journey)

Nearly every plane says by radio, twice a second, who it is, where, how high and how fast. This is called ADS-B, and it is not secret: anybody with a small receiver can hear it. Thousands of volunteers all over the world have such a receiver on the roof, and send on what they hear to a server. The radar asks this server: what is flying near my home? And it draws the answer.

So **the radar itself hears no planes.** It has no aerial for them. It needs WiFi, and at the other end a server that answers. It is the same with the ships, the weather and the map.

## Who is asked for what

| | From | How often |
| Planes | adsb.lol or adsb.fi, free, made by volunteers | every 5 seconds |
| Planes | Flightradar24, with a key of your own | every 20 seconds |
| Ships | Open Waters, from receivers on the shores | every 30 seconds, while ships are shown |
| Weather, air | Open-Meteo | every 30 minutes |
| The map | OpenStreetMap | once, then it is kept |
| Sun, moon, stars | nobody, the radar works them out | |
| The country of your home | OpenStreetMap | once for each home |

On the desk each window has its source written at its foot. All of them are free, and most are run by people in their spare time. That is why the radar does not ask more often than it has to.

**What they learn about you:** a point that is rounded to about a kilometre for the planes and to about ten for the weather. No name, no address.

## Why planes move although the answer is five seconds old

Between two answers the radar flies each plane on by itself, with the speed, the direction and the turn it had. When the next answer comes, the plane glides to where it really is. Mostly you do not see it. If a plane turns just then, it may slide sideways for a moment.

If a plane is not heard for half a minute, it goes from the picture.

## What happens in one question

![Nine letters for one answer](talk)

It looks so simple: the radar asks, the server answers. But everything on the internet today goes in a sealed envelope. That is the S in HTTPS, and before the first word is said, the two must find each other, show who they are, and agree on a secret key. Several letters go to and fro, and **each has to arrive**. If one is lost, it is sent again, and that takes time. Where it can, the radar keeps the line open afterwards, so that the next question goes quicker.

## Why a weak signal means no planes

WiFi hides its mistakes. A letter that arrives damaged is sent again, several times if need be, without a word to you. With a good signal nearly every one gets through at once. With a weak one the half of them may be lost, and now count: nine letters in a row, each sent two or three times, each with a pause. Out of half a second it becomes five. The radar waits nine seconds, then it gives up, and asks again later.

This is why a weak WiFi looks so strange: **the bars are there, the network is joined, and still nothing comes**, or only a part of the map. Being joined needs one short word now and then. An answer needs hundreds of letters without a gap.

| The level | What you notice |
| better than −67 | everything comes at once |
| −67 to −75 | fine, the map takes a little longer |
| −75 to −80 | now and then an answer is missing |
| under −80 | planes jump, the map has holes, the weather is old |

It is not only the distance. A level of −60 on a channel where ten neighbours are talking is no better than −78 in a quiet village.

## What helps, in this order

1. Move the radar. A hand's width, off the metal, away from the back of a television or a microwave oven.

2. Turn it, so that the end of the board with the aerial looks towards the router or at least away from the wall.

3. Change the router's channel to the one WIFI SCAN calls the quietest, and its width to 20 MHz.

4. Put the router higher, and in the open.

5. Only then buy a repeater. Put it half way, where the signal is **still good**. In the corner where it is already bad it only repeats the bad.

## What the words mean

**ASKING**: the question is on its way. **NO ANSWER**: nothing came back in time, either the WiFi is weak or the server is down. **NO WIFI**: the radar has lost your network. It tries again every few seconds, by itself, and it goes through all five networks it remembers.

In the MESSAGES of the board on the site a server's answer has a number. These are the same all over the internet:

| | |
| 200 | all is well |
| 404 | what was asked for is not there |
| 429 | too many questions: the radar waits longer each time, and then asks again |
| 500, 502, 503 | the server has trouble of its own |
| 0 | no answer at all |

If one of the two free servers for planes does not answer, the radar asks the other. With **429** patience is all that helps. If you have several radars, they all come from the same address, and the server counts them together.

## Joined, and no answer from anybody

Sometimes a router lets a device in and then forgets it. All looks well, and nothing works. The radar knows this: if for two minutes not one server has answered, it leaves the network and joins it again. If that does not help, it waits longer each time, up to half an hour, so as not to disturb your router. If the internet is down in the whole house, the radar cannot mend it. It will notice by itself when it is back.

## What works without the internet

SKY, all of it. WIFI SCAN. The clock, as long as the radar is not switched off. The pieces of the map that have come once are kept, even while the radar is switched off. The planes, the ships and the weather stay away until there is somebody to ask.
