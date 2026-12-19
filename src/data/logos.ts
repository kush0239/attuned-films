/**
 * "TRUSTED BY" LOGOS (homepage)
 *
 * Files live in /public/images/logos/ (black logo on white/transparent).
 * Each logo has a fixed spot in the grid, copied from the original site:
 *   d = desktop position, m = mobile position, as "rowStart/colStart/rowEnd/colEnd".
 *   Desktop columns run 2-26 (24 columns), mobile 2-10 (8 columns).
 *
 * To swap a logo, replace the file (same name) or change `file` below.
 * To add one, copy a line and give it a free spot (e.g. add a row: rows
 * 17-18 on desktop are free below the last line of logos).
 */
export type Logo = { name: string; file: string; d: string; m: string };

export const logos: Logo[] = [
  { name: "Fatboy Bikes", file: "fatboy.jpg", d: "4/2/6/5", m: "4/6/7/10" },
  { name: "The Kitchen", file: "the-kitchen.jpg", d: "4/6/6/9", m: "21/2/25/6" },
  { name: "ACCIONA", file: "acciona.png", d: "4/10/6/14", m: "7/2/9/6" },
  { name: "Ride To Give", file: "ride-to-give.png", d: "4/15/6/18", m: "15/6/18/10" },
  { name: "URBNSURF", file: "urbn-surf.png", d: "3/19/7/22", m: "9/6/12/10" },
  { name: "TCS Sydney Marathon", file: "tcs-sydney-marathon.png", d: "4/23/6/26", m: "4/2/7/6" },

  { name: "Surfers for Climate", file: "surfers-for-climate.png", d: "7/2/10/5", m: "15/2/18/6" },
  { name: "Bolero", file: "bolero.png", d: "7/6/10/9", m: "9/2/12/6" },
  { name: "Wearn", file: "wearn.png", d: "7/10/10/14", m: "12/2/15/6" },
  { name: "Clutch", file: "clutch.png", d: "7/15/10/18", m: "34/6/37/10" },
  { name: "Sleep Ins", file: "sleep-ins.png", d: "7/19/10/22", m: "28/2/31/6" },
  { name: "Blue Minds", file: "blue-minds.png", d: "7/23/10/26", m: "22/6/25/10" },

  { name: "Harbour 10km", file: "harbour-10km.png", d: "11/2/13/5", m: "31/6/34/10" },
  { name: "Local & Yonder", file: "local-and-yonder.png", d: "11/6/13/9", m: "25/6/28/10" },
  { name: "The Good Human Factory", file: "good-human-factory.png", d: "9/9/15/15", m: "11/6/16/10" },
  { name: "FDC", file: "fdc.png", d: "11/15/13/18", m: "28/6/31/10" },
  { name: "Wilson Visuals", file: "wilson-visuals.png", d: "11/19/13/22", m: "34/2/37/6" },
  { name: "Strava Sharks", file: "strava-sharks.jpg", d: "11/23/13/26", m: "37/6/40/10" },

  { name: "Kate Lawrence Interiors", file: "kate-lawrence-interiors.png", d: "15/2/17/5", m: "18/2/21/6" },
  { name: "The Plastic Country", file: "the-plastic-country.png", d: "13/5/18/10", m: "24/2/29/6" },
  { name: "Rhythm", file: "rhythm.png", d: "15/10/17/14", m: "7/6/9/10" },
  { name: "The Mirabel Foundation", file: "mirabel-foundation.jpg", d: "15/15/17/18", m: "37/2/40/6" },
  { name: "Armani Exchange", file: "armani-exchange.jpg", d: "15/19/17/22", m: "18/6/21/10" },
  { name: "Transit", file: "transit.jpg", d: "15/23/17/26", m: "31/2/34/6" },
];
