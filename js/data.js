/* ONE place to edit. Anything marked TODO still needs Craig to confirm.
   Source: the Lion's Facebook page (posts and graphics, 2 to 27 Oct 2026). */
window.LION = {
  name: "The Lion",
  address: "High Street, Earls Colne, Essex CO6\u00a02PA",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Lion+High+Street+Earls+Colne+CO6+2PA",
  phone: "01206 911385",
  email: "bookings@thelionearlscolne.com",   // the address the Lion gives for bookings in its own Facebook posts (Dec 2026)
  bookingUrl: "https://booking.stampede.ai/v3/977f7f54-ec77-4e9e-82a9-6c597b43e504/HXK4R7238COI",   // the Lion's own Stampede link (from Kev, 30 Oct 2026). Every Book button follows this one line.
  // Contact form delivery: a free Web3Forms access key (web3forms.com, sign up with the address that should get the messages). The key is safe to publish; the address stays private. Empty = the form says it is not switched on yet.
  formKey: "4131f88a-eb53-44ec-af37-3fc3995162ed",  // Web3Forms public access key, form "Lion website contact form", registered to the bookings inbox (13 Dec 2026)
  facebook: "https://www.facebook.com/profile.php?id=61594219600168",

  // From the Lion's "Updated opening hours" Facebook post of 15 Oct 2026 (supersedes the 2 Oct graphic).
  // TODO: confirm these are the standing hours.
  // 0 = Sunday. close past 24 means after midnight. kitchen = [start, end] windows (24h decimals).
  hours: {
    0: { open: 12, close: 20, kitchen: [[12, 17]] },
    1: null,
    2: { open: 16, close: 23, kitchen: [[17.5, 20.5]], note: "2For1 burgers. Games night and poker" },   // ASSUMED: Tuesday food 5:30 to 8:30pm like every other evening; the Lion's 4 Dec post gives no times. TODO: Craig to confirm.
    3: { open: 16, close: 22, kitchen: [[17.5, 20.5]], note: "2For1 pizzas" },
    4: { open: 12, close: 23, kitchen: [[12.5, 14.5], [17.5, 20.5]], note: "2For1 curries" },
    5: { open: 12, close: 25, kitchen: [[12.5, 14.5], [17.5, 20.5]] },
    6: { open: 12, close: 25, kitchen: [[12.5, 14.5], [17.5, 20.5]] }
  },

  // The week as the Lion actually runs it (Facebook, Oct 2026; 2For1 burgers and curries added from the 4 Dec 2026 post). TODO: confirm Tapas Friday is still running and its times.
  week: [
    { day: "Tuesday", title: "2For1 burgers", note: "Games night and poker from 7:30pm" },
    { day: "Wednesday", title: "2For1 pizzas", note: "5:30 to 8:30pm. Eat in or take away" },
    { day: "Thursday", title: "2For1 curries", note: "Food lunch and evening" },
    { day: "Friday", title: "Tapas Friday", note: "5:30 to 8:30pm" },
    { day: "Saturday", title: "Open until 1am", note: "Food lunch and evening" },
    { day: "Sunday", title: "Sunday roast", note: "12 to 5pm. Book ahead" }
  ]
  // Menus live in data/menu.json (written by tools/extract_menu.py)
};
