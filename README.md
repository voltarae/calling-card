# Calling Card

**Calling Card - the most handy way to share your info with everyone.**

A free, open-source contact card page by [Volta Rae](https://voltarae.com). It's the card I hand out on set, and now it can be yours.

**Make yours:** https://voltarae.com/calling-card/

## What your card does

- **Add to Contacts.** One tap saves your name, number, email, Instagram and website to their phone.
- **QR code.** Tap it to fill the screen, and they scan you right off your phone. Put a lightning bolt or your own emoji in the middle: the code switches to its strongest error correction, so it still scans.
- **Text me.** Opens their messages with your number already in.
- **Share my card.** Sends your contact through any app on their phone.
- **Kept from bots.** Your number and email aren't written in the page as plain text.
- **No app, no account.** It's a web page. It opens in any phone's browser.

## Make your card

Open the maker page ([voltarae.com/calling-card](https://voltarae.com/calling-card/), or `index.html` from this repo), type your details and pick a button colour. Nothing you type leaves your device.

- **Download my card** gives you one web page file with everything inside it.
- **Download contact file** gives you a `.vcf` for Mac Contacts, Outlook or Google Contacts.

## Put it online

1. **Any website:** upload your card file, for example as `card/index.html`, and your link is yoursite.com/card.
2. **GitHub Pages, free:** make a repository, upload the file as `index.html`, and turn on Pages in its settings.
3. **WordPress with [Volta's Theme](https://github.com/voltarae/volta-theme):** Calling Card is built in as an add-on, off until you want it. Go to Appearance → Customize → Calling Card and tick “Show my Calling Card”. It lives at yoursite.com/card, and your number and email aren't in the page at all: the site hands them over only when a person opens the card.

## What's in this repo

| File | What it is |
|---|---|
| `calling-card.js` | The card itself: the `CallingCard` script, with the QR code generator inside. No other files needed. |
| `index.html` | The maker page. It carries a copy of `calling-card.js`, because “Download my card” copies that script into the card it makes. |
| `tools/sync.mjs` | Copies `calling-card.js` into `index.html`. Run `node tools/sync.mjs` after you change the script. |
| `fonts/` | Bebas Neue and Courier Prime, kept here so the page loads nothing from other sites. |

Change `calling-card.js`, run `node tools/sync.mjs`, and open `index.html` through any web server (for example `python3 -m http.server`) to try it. The Checks workflow fails if `index.html` doesn't carry the current script.

The same script runs in two other places, and the copies stay identical: the maker page on voltarae.com, and Volta's Theme's add-on (`themes/voltas-theme/assets/js/calling-card.js`).

### Using the script on your own page

```html
<div id="card"></div>
<script src="calling-card.js"></script>
<script>
  CallingCard.render(document.getElementById("card"), {
    name: "Your Name", role: "Gaffer", company: "", phone: "555 010 0100",
    email: "you@example.com", instagram: "yourhandle", website: "yoursite.com", color: "#0d0d0d",
    mark: "bolt"   // the picture in the QR code: "bolt", an emoji such as "🎬", or leave it out
  });
</script>
```

## License

Copyright © 2026 Volta Rae.

Calling Card is free software under the **GNU Affero General Public License, version 3 or later** ([LICENSE](LICENSE)), the same license as Starmatic. Use it, change it and share it. If you share a changed version, or run one for other people on a website, share its source under the same license. Please keep the “Made with Calling Card by Volta Rae” line.

- QR code generator for JavaScript by Kazuhiko Arase, MIT License (its notice is at the top of `calling-card.js`). “QR Code” is a registered trademark of DENSO WAVE INCORPORATED.
- Bebas Neue (Dharma Type) and Courier Prime (Alan Dague-Greene for Quote-Unquote Apps): SIL Open Font License 1.1 ([fonts/OFL.txt](fonts/OFL.txt)).
