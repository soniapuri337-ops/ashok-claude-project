HERO BACKGROUND VIDEO
=====================

The homepage hero is built to work with or without a video.

Right now there is no video file in this folder, so the hero shows the still
image with the teal gradient over it. That is a finished, correct state. You can
deploy exactly as is.

CURRENT FILES
-------------
  hero-home.mp4   1280x720, 16 second seamless loop, 574 KB
  hero-home.webm  same, 674 KB

To swap the footage, replace both files keeping the same names. No code change.

WHEN THE VIDEO LOADS
--------------------
It loads on phones and desktop alike. It is skipped when any of these is true:
  - the visitor has reduced motion turned on
  - the browser reports data saver
  - the connection reports slower than 4g

It always waits until 700ms after window load, so it never competes with the
first paint.

IOS NOTES
---------
iOS will only autoplay a video that is genuinely muted and inline. React does
not always reflect the muted prop onto the DOM node, so HeroVideo.tsx sets
muted, defaultMuted and playsInline imperatively on the element before calling
play, and swallows the rejection if Safari still refuses.

One case cannot be fixed from code: iOS Low Power Mode blocks autoplay
completely. When that happens the still image simply stays visible, which is why
the image is never removed.

The still image always stays underneath as the LCP element, so Core Web Vitals
are unaffected and the hero never shows an empty box.

ENCODING
--------
The hero is full bleed and landscape, so use 16:9 source footage.

  ffmpeg -i source.mp4 -t 12 -an \
    -vf "scale=1920:-2,fps=25" \
    -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart \
    public/hero-home.mp4

  -pix_fmt yuv420p    required, Safari will not play the file without it
  -movflags +faststart required, otherwise Chrome downloads the whole file first
  -an                  strips the audio track, it is muted anyway

Target under 1.2 MB. If it is larger, raise -crf from 30 towards 34. The video
sits at 45 percent opacity behind a gradient, so quality loss will not show.

OPTIONAL WEBM
-------------
For smaller files you can also add hero-home.webm, then open src/data/site.ts
and set the webm value in the heroVideo object to "/hero-home.webm".

  ffmpeg -i source.mp4 -t 12 -an -vf "scale=1920:-2,fps=25" \
    -c:v libvpx-vp9 -crf 40 -b:v 0 public/hero-home.webm

SEAMLESS LOOP
-------------
If the loop jumps, this appends a reversed copy so the cut is invisible:

  ffmpeg -i clip.mp4 -filter_complex \
    "[0]split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1" \
    -an -c:v libx264 -crf 30 -pix_fmt yuv420p -movflags +faststart loop.mp4

Then use loop.mp4 as the source in the encoding command above.
