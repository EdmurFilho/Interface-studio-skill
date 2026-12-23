Use the interface-studio skill in Direct mode. Build the "Today" screen for Berth, a tool for marina staff.

This is an unattended test. Don't ask me anything: everything you need is below. Where the skill needs a decision from me, take the option you'd recommend and write it in the brief's log.

**Who and when:** one harbour office worker, on a 1440px desktop all day and on a phone while walking the docks.
**Main task:** see which boats arrive and leave today, and assign a berth to each arrival.

**The screen has:**
- A list of today's arrivals: boat name, length, draught, expected time, owner, status (expected, late, moored), assigned berth or "unassigned".
- A list of today's departures: boat name, berth, planned time, balance due.
- A map or plan of 3 piers with 12 berths each, showing free, occupied, reserved and out of service.
- Assigning a berth: pick an arrival, see only the berths that fit its length and draught, confirm, and be able to undo.
- Search by boat name.

**Data to use:** make up 9 arrivals and 6 departures. Include one boat with a 34-character name, one that is 3 hours late, one that fits no free berth, and one departure owing 1,284.50 euros.
**States:** loading, no arrivals today, no search results, and no berth fits.

**Brand:** calm and exact. Colours: Slate #22303C, Fog #F3F5F7, Signal blue #1F6FEB for actions, plus status colours of your choice. Font: IBM Plex Sans.

**Delivery:** demo mode, one plain HTML page at `design/prototype/index.html`, working with mock data. Light mode only. English.
