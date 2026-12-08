/*
 * The three snail ads. Times are in seconds on the voiceover clock (the VO starts at 0).
 * Line times come from the team's script timings, checked against silencedetect on each VO.
 * Inside a line, each caption group gets a share of the line's time by character count (no word timestamps yet).
 * Markup: *word* = accent (AdFlex purple chip). Digits and Latin words are set in the Latin font automatically.
 */
export type Line = {t0: number; t1: number; groups: string[]};
export type Ad = {
  id: string;
  clip: string;
  vo: string;
  dur: number; // total length
  hook: {text: string; out: number}; // headline over the first spoken line
  lines: Line[];
  bumpAt: number[]; // +7 % emphasis bumps (AdFlex mentions)
  endAt: number; // hard cut to the end card, on the price line
};

export const ADS: Ad[] = [
  {
    id: 'snail',
    clip: 'clips/snail.mp4',
    vo: 'audio/vo-snail.wav',
    dur: 12.8,
    hook: {text: 'بسرعة *حلزونة*؟', out: 1.95},
    lines: [
      {t0: 2.1, t1: 4.0, groups: ['لأنك ما عندك', 'اشتراك *أدفلكس*']},
      {t0: 4.2, t1: 6.3, groups: ['أكثر من *100*', 'موديل ذكاء اصطناعي']},
      {t0: 6.5, t1: 8.5, groups: ['صور وفيديو', 'وجدولة وإعلانات']},
      {t0: 8.7, t1: 9.95, groups: ['كله *باشتراك واحد*']},
    ],
    bumpAt: [3.05],
    endAt: 10.1,
  },
  {
    id: 'content-machine',
    clip: 'clips/content-machine.mp4',
    vo: 'audio/vo-content-machine.wav',
    dur: 11.5,
    hook: {text: 'كل بوست *بإيدك*؟', out: 2.3},
    lines: [
      {t0: 2.5, t1: 4.4, groups: ['*أدفلكس*', 'مكينة محتوى كاملة']},
      {t0: 4.7, t1: 8.7, groups: ['تسوي الصور', 'والفيديو والكابشن', 'وتجدولها على', '*كل حساباتك*']},
    ],
    bumpAt: [2.5],
    endAt: 8.95,
  },
  {
    id: 'claude',
    clip: 'clips/claude.mp4',
    vo: 'audio/vo-claude.wav',
    dur: 11.9,
    hook: {text: '*10* أدوات لإعلان واحد؟', out: 2.9},
    lines: [
      {t0: 3.1, t1: 5.3, groups: ['اربط *أدفلكس*', 'بـ Claude']},
      {t0: 5.6, t1: 7.9, groups: ['واطلب بالكلام:', 'صورة، فيديو،', 'إعلان، جدولة…']},
      {t0: 8.2, t1: 9.0, groups: ['*ويسويها لك*']},
    ],
    bumpAt: [3.6],
    endAt: 9.25,
  },
];

export type Cap = {t0: number; t1: number; text: string; cut?: boolean};

/** Split each line into caption groups, timed by character share; a caption holds until the next when the gap is < 0.35 s. */
export const captions = (ad: Ad): Cap[] => {
  const out: Cap[] = [];
  for (const l of ad.lines) {
    const lens = l.groups.map((g) => g.replace(/\*/g, '').length);
    const total = lens.reduce((a, b) => a + b, 0);
    let t = l.t0;
    l.groups.forEach((g, i) => {
      const d = ((l.t1 - l.t0) * lens[i]) / total;
      out.push({t0: t, t1: t + d, text: g});
      t += d;
    });
  }
  for (let i = 0; i < out.length - 1; i++) {
    if (out[i + 1].t0 - out[i].t1 < 0.35) {
      out[i].t1 = out[i + 1].t0;
      out[i].cut = true;
    }
  }
  return out;
};
