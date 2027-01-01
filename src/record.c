// What a twin draws, told as a list: linked over the radar's own drawing calls (--wrap, record.js), which go on drawing as
// before. A line of the list: the call, the rows it may touch, its numbers, its colour and how opaque, its text at the end
#include <emscripten.h>
#include <stdarg.h>
#include <stdio.h>
#include "font.h"

static char s_said[4 << 20];
static int  s_n, s_on;

EMSCRIPTEN_KEEPALIVE void rec_on(int on) { s_on = on; if (on) { s_n = 0; s_said[0] = 0; } }
EMSCRIPTEN_KEEPALIVE const char *rec_said(void) { return s_said; }

static void say(const canvas_t *cv, const char *f, ...)
{
    if (!s_on || s_n > (int)sizeof s_said - 2048) return;
    va_list v;
    va_start(v, f);
    s_n += snprintf(s_said + s_n, 64, "%d %d ", cv->y0, cv->y0 + cv->h);
    s_n += vsnprintf(s_said + s_n, 1024, f, v);
    va_end(v);
    s_said[s_n++] = '\n';
    s_said[s_n] = 0;
}

#define F(x) ((double)(x))
#define W(ret, name, args, pass, ...) \
    ret __real_##name args; \
    ret __wrap_##name args { say(cv, __VA_ARGS__); return __real_##name pass; }

W(void, gfx_fill, (canvas_t *cv, int x, int y, int w, int h, uint32_t c, int a), (cv, x, y, w, h, c, a), "fill %d %d %d %d %u %d", x, y, w, h, c & 0xFFFFFFu, a)
W(void, gfx_hline, (canvas_t *cv, int x0, int x1, int y, uint32_t c, int a), (cv, x0, x1, y, c, a), "line %d %d %d %d 1 %u %d", x0, y, x1, y, c & 0xFFFFFFu, a)
W(void, gfx_vline, (canvas_t *cv, int x, int y0, int y1, uint32_t c, int a), (cv, x, y0, y1, c, a), "line %d %d %d %d 1 %u %d", x, y0, x, y1, c & 0xFFFFFFu, a)
W(void, gfx_hatch, (canvas_t *cv, int x, int y, int w, int h, uint32_t c, int a), (cv, x, y, w, h, c, a), "hatch %d %d %d %d %u %d", x, y, w, h, c & 0xFFFFFFu, a)
W(void, gfx_line, (canvas_t *cv, float x0, float y0, float x1, float y1, float w, uint32_t c, int a), (cv, x0, y0, x1, y1, w, c, a), "line %.2f %.2f %.2f %.2f %.2f %u %d", F(x0), F(y0), F(x1), F(y1), F(w), c & 0xFFFFFFu, a)
W(void, gfx_seg, (canvas_t *cv, float x0, float y0, float x1, float y1, float w, uint32_t c, int a), (cv, x0, y0, x1, y1, w, c, a), "line %.2f %.2f %.2f %.2f %.2f %u %d", F(x0), F(y0), F(x1), F(y1), F(w), c & 0xFFFFFFu, a)
W(void, gfx_seg_halo, (canvas_t *cv, float x0, float y0, float x1, float y1, const gfx_halo_t *H, uint32_t c, uint32_t hot, int round, int part, const float *cut), (cv, x0, y0, x1, y1, H, c, hot, round, part, cut), "line %.2f %.2f %.2f %.2f 1.2 %u %d", F(x0), F(y0), F(x1), F(y1), hot & 0xFFFFFFu, H->c[0] > H->h[0] ? H->c[0] : H->h[0])
W(void, gfx_ring_halo, (canvas_t *cv, float cx, float cy, float r, const gfx_halo_t *H, uint32_t c, uint32_t hot), (cv, cx, cy, r, H, c, hot), "ring %.2f %.2f %.2f 1.2 %u %d", F(cx), F(cy), F(r), hot & 0xFFFFFFu, H->c[0] > H->h[0] ? H->c[0] : H->h[0])
W(void, gfx_ring, (canvas_t *cv, float cx, float cy, float r, float w, uint32_t c, int a), (cv, cx, cy, r, w, c, a), "ring %.2f %.2f %.2f %.2f %u %d", F(cx), F(cy), F(r), F(w), c & 0xFFFFFFu, a)
W(void, gfx_disc, (canvas_t *cv, float cx, float cy, float r, uint32_t c, int a), (cv, cx, cy, r, c, a), "disc %.2f %.2f %.2f %u %d", F(cx), F(cy), F(r), c & 0xFFFFFFu, a)
W(void, gfx_dot, (canvas_t *cv, float x, float y, uint32_t c, int a), (cv, x, y, c, a), "disc %.2f %.2f 0.6 %u %d", F(x), F(y), c & 0xFFFFFFu, a)
W(void, gfx_tri, (canvas_t *cv, float x0, float y0, float x1, float y1, float x2, float y2, uint32_t c, int a), (cv, x0, y0, x1, y1, x2, y2, c, a), "poly 3 %.2f %.2f %.2f %.2f %.2f %.2f %u %d", F(x0), F(y0), F(x1), F(y1), F(x2), F(y2), c & 0xFFFFFFu, a)
W(void, gfx_arc, (canvas_t *cv, float cx, float cy, float r, float deg0, float deg1, float w, uint32_t c, int a), (cv, cx, cy, r, deg0, deg1, w, c, a), "arc %.2f %.2f %.2f %.2f %.2f %.2f %u %d", F(cx), F(cy), F(r), F(deg0), F(deg1), F(w), c & 0xFFFFFFu, a)
W(int, micro_text, (canvas_t *cv, int x, int y, const char *s, uint32_t c, int a, int scale), (cv, x, y, s, c, a, scale), "micro %d %d %d %u %d %s", x, y, scale, c & 0xFFFFFFu, a, s)

void __real_gfx_poly(canvas_t *cv, const float *xy, int n, uint32_t c, int a);
void __wrap_gfx_poly(canvas_t *cv, const float *xy, int n, uint32_t c, int a)
{
    char t[400];
    int k = 0;
    for (int i = 0; i < 2 * n && k < 380; i++) k += snprintf(t + k, sizeof t - (size_t)k, "%.2f ", F(xy[i]));
    say(cv, "poly %d %s%u %d", n, t, c & 0xFFFFFFu, a);
    __real_gfx_poly(cv, xy, n, c, a);
}

#if RADAR_EPAPER
#include "paper.h"
/* the paper's own lines; where the canvas is not soft they call the ones above */
#undef W
#define W(name, args, pass, ...) \
    void __real_##name args; \
    void __wrap_##name args { if (cv->soft) { say(cv, __VA_ARGS__); } __real_##name pass; }

W(paper_line, (canvas_t *cv, float x0, float y0, float x1, float y1, float w, uint32_t c), (cv, x0, y0, x1, y1, w, c), "line %.2f %.2f %.2f %.2f %.2f %u 255", F(x0), F(y0), F(x1), F(y1), F(w), c & 0xFFFFFFu)
W(paper_disc, (canvas_t *cv, float cx, float cy, float r, uint32_t c), (cv, cx, cy, r, c), "disc %.2f %.2f %.2f %u 255", F(cx), F(cy), F(r), c & 0xFFFFFFu)
W(paper_ring, (canvas_t *cv, float cx, float cy, float r, float w, uint32_t c), (cv, cx, cy, r, w, c), "ring %.2f %.2f %.2f %.2f %u 255", F(cx), F(cy), F(r), F(w), c & 0xFFFFFFu)
#endif

/* a text: where its base line is, and how wide a letter is, which says how large the letters are */
static void text(const canvas_t *cv, const font_t *f, int x, int y, const char *s, uint32_t c, int a, int maxw)
{
#if RADAR_EPAPER
    if (f == &FONT_PAPER_S || f == &FONT_PAPER_M || f == &FONT_PAPER_L || f == &FONT_PAPER_XL || f == &FONT_PAPER_XXL) {
        say(cv, "print %d %d %d %d %d %u %d %s", x, y + f->ascent, f->line_h, font_width(f, s), maxw, c & 0xFFFFFFu, a, s);   // bold ones, each letter as wide as it is
        return;
    }
#endif
    int adv = 0;
    for (int i = 0; i < f->count; i++) if (f->glyphs[i].cp == '0') adv = f->glyphs[i].adv;
    say(cv, "text %d %d %d %d %d %u %d %s", x, y + f->ascent, adv, f->line_h, maxw, c & 0xFFFFFFu, a, s);
}
int __real_font_text(canvas_t *cv, const font_t *f, int x, int y, const char *s, uint32_t c, int a);
int __wrap_font_text(canvas_t *cv, const font_t *f, int x, int y, const char *s, uint32_t c, int a)
{
    text(cv, f, x, y, s, c, a, 0);
    return __real_font_text(cv, f, x, y, s, c, a);
}
int __real_font_text_clip(canvas_t *cv, const font_t *f, int x, int y, const char *s, uint32_t c, int a, int maxw);
int __wrap_font_text_clip(canvas_t *cv, const font_t *f, int x, int y, const char *s, uint32_t c, int a, int maxw)
{
    text(cv, f, x, y, s, c, a, maxw);
    return __real_font_text_clip(cv, f, x, y, s, c, a, maxw);
}
int __real_font_text_rim(canvas_t *cv, const font_t *f, int x, int y, const char *s, uint32_t c, int a, uint32_t rc, int ra, uint8_t *m, int size);
int __wrap_font_text_rim(canvas_t *cv, const font_t *f, int x, int y, const char *s, uint32_t c, int a, uint32_t rc, int ra, uint8_t *m, int size)
{
    text(cv, f, x, y, s, c, a, 0);
    return __real_font_text_rim(cv, f, x, y, s, c, a, rc, ra, m, size);
}
#if RADAR_EPAPER
/* turned a quarter: where its base line is, which stands upright */
int __real_font_text_down(canvas_t *cv, const font_t *f, int x, int y, const char *s, uint32_t c);
int __wrap_font_text_down(canvas_t *cv, const font_t *f, int x, int y, const char *s, uint32_t c)
{
    const int wide = font_width(f, s);
    say(cv, "down %d %d %d %d %u 255 %s", x - f->ascent, y, f->line_h, wide, c & 0xFFFFFFu, s);
    return __real_font_text_down(cv, f, x, y, s, c);
}
#endif
