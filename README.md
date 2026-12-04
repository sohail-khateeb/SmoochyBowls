# Smoochy Bowls: concept website

A concept website for Smoochy Bowls, a smoothie-bowl cafe in Jayanagar, Bengaluru.
Made by a LIT School student team for a class project. **It is not the official Smoochy Bowls site.**

## See it

Download `index.html` and open it in any browser. It is one self-contained file with no build step.
It loads three fonts from Google Fonts, so it looks best with an internet connection.

## What is on the page

- **Hero:** "love at first bite" in bouncing sticker letters, with a realistic 3D bowl seen from the side. Its toppings swap between all 8 bowls. A live "open right now" line sits under the bowl, and the "order now" button in the top bar is on every screen.
- **Pick your trip:** 8 scroll chapters, one per place, in one pinned screen. The words sit loosely on one side, the bowl on the other. Once the camera rises to the top view of the finished bowl, a pair of lips with the price pops in under it with a "tap to order" tag; tapping the lips opens the order chooser. The smoothie pours and the toppings land band by band, each ingredient label popping in as its topping lands. "stop 3 of 8, next" moves on without scrolling.
- **The travelling bowl:** a polished coconut shell bowl that stays with you for the whole page. It parks beside the content where there is room and docks in the bottom corner where there is not. In the corner it is an order button with a "tap to order" tag.
- **Sip the trip:** the 5 shakes pour in thick, like smoothies, every time you come back to them. Tap a glass to take a sip. Each shake has its own order button.
- **Spin the trip:** a lucky wheel in place of the old quiz. The 8 places sit round a pink and white sticker wheel, the 3D bowl sits in its hub and a pair of lips marks the top. Tap "spin it", the wheel or the bowl: the wheel turns, slows and stops with one place under the lips. The pick is random every time and never the same place twice in a row. Then the wheel shrinks away, the bowl grows and builds itself, and the place name, a handwritten line and the lips price appear. The lips carry "tap to order" curved over them and open the order chooser, as under each bowl. "Share it with your bowl twin" opens WhatsApp with a message that names your bowl and links to Google Maps and the cafe's Instagram.
- **First wah. then:** a yellow band. "mwah." starts out blurred. The first tap clears the blur, and that tap and every tap after it pops lips emojis.
- **The rest of the menu:** sandwiches, crunchy bites and sweets, marked "available in store".
- **Come say hi:** address, hours, a live open/closed line in India time, and links to Maps, Swiggy, Zomato and Instagram. The bowl sits inside the card on a pink mat. Tap it for the next bowl.

The 3D bowl lowers its own sharpness a step at a time on a device that draws it slowly, so the motion stays smooth. Tap anywhere on the page to leave a kiss mark. The stickers in the hero can be dragged around, and the bowl can be dragged to spin it. The logo in the top bar takes you back to the top. Every order button opens the same chooser: Swiggy, Zomato or walking in, each with its listed price, plus whether the cafe is open right now. For a shake it offers walking in only. It closes with the ✕, "not now", or a tap outside.

## Files

| Path | What it is |
|---|---|
| `index.html` | The latest site. |
| `CONTEXT.md` | Project notes: the brief, brand facts, the menu and the to-do list. Public copy, with privately shared figures left out. |
| `older-versions/v6-flat-stickers.html` | The pink sticker look with no 3D. Bowls are flat drawings seen from above. |
| `older-versions/v1-simple.html` | First flat version. Uses old prices. |
| `older-versions/v2-first-3d.html` | First 3D version (Three.js). |
| `older-versions/v3-sticker-redesign.html` | Sticker-style 3D redesign. |
| `older-versions/v4-realistic-genz.html` | Realistic 3D bowl with the Gen-Z look. |
| `older-versions/v5-vite-3d.html` | The 3D version rebuilt with Vite and post-processing. |
| `older-versions/v5-vite-source/` | Source for v5. Run `npm install`, then `npm run dev`. |

## Good to know

- The bowls are 3D models made in code and the shakes are drawings. Neither is a photo of the food.
- The 3D uses three.js (MIT licence), which sits inside `index.html` so the page stays one file of about 800 KB. If a browser cannot do 3D, the page shows flat drawings of the bowls instead.
- Menu items and prices are from the cafe's in-store menu as the team saw it in 2026. Delivery apps charge more.
- Opening hours are from the cafe's Instagram bio.
- The name, menu and taglines belong to Smoochy Bowls. This project only uses them for a student assignment.
