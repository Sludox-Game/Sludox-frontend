# Sludox-frontend — Minor Issues Backlog (8 Issues)

Sized strictly as **100 pts (Trivial / Good First Issue)** in Drips Wave criteria.

---

## #1: Add aria-label to dice roll button and audio mute/unmute toggle controls

- **Labels**: `complexity:trivial, frontend, accessibility, good first issue`

- **Complexity**: `100 pts` (Trivial)


### Summary
Ensure screen readers correctly describe interactive game controls and audio toggle states.

### Requirements
- Add `aria-label="Roll dice"` and `aria-label="Mute game sounds"` / `"Unmute game sounds"`.
- Include `aria-pressed="true"` on active audio buttons.
- Verify keyboard accessibility with Tab and Space.

---

## #2: Add game favicon, OpenGraph banner, and PWA manifest configuration in layout.tsx

- **Labels**: `complexity:trivial, frontend, seo`

- **Complexity**: `100 pts` (Trivial)


### Summary
Configure comprehensive page metadata and social cards for the Sludox game web client.

### Requirements
- Configure title template: `%s | Sludox - On-Chain Ludo on Stellar`.
- Add 512x512 PNG/SVG favicon and OpenGraph sharing banner.
- Configure web app manifest for installable PWA experience.

---

## #3: Add accessible alt text to player avatar tokens and board element assets

- **Labels**: `complexity:trivial, frontend, accessibility`

- **Complexity**: `100 pts` (Trivial)


### Summary
Ensure all board pieces and player avatars have descriptive `alt` tags indicating player color and position.

### Requirements
- Add `alt="Red player piece"`, `alt="Green player piece"`, etc.
- Provide accessible descriptions for safe-star and finish-triangle board tiles.
- Verify layout shifts (CLS) are 0 by specifying image dimensions.

---

## #4: Document board piece coordinate types and GameCanvas props with TypeScript interfaces

- **Labels**: `complexity:trivial, frontend, documentation, good first issue`

- **Complexity**: `100 pts` (Trivial)


### Summary
Standardize TypeScript interfaces and JSDoc documentation across canvas board rendering components.

### Requirements
- Document `Coordinate`, `PiecePosition`, `BoardTheme`, and `GameCanvasProps`.
- Export interfaces from dedicated `types/game.ts` module.
- Verify `npm run build` succeeds without type errors.

---

## #5: Add animated empty state when no active matches are found in matchmaking lobby

- **Labels**: `complexity:trivial, frontend, ui/ux`

- **Complexity**: `100 pts` (Trivial)


### Summary
Render friendly empty state when browsing active match lobbies with zero open games.

### Requirements
- Display clean illustration with message: "No open matches right now. Create a new game lobby to challenge players!".
- Provide primary CTA button: "Create Match".
- Verify responsive rendering on mobile viewports.

---

## #6: Standardize game room chat message bubble styling and auto-scroll behavior

- **Labels**: `complexity:trivial, frontend, ui/ux`

- **Complexity**: `100 pts` (Trivial)


### Summary
Ensure chat messages scroll automatically to the latest entry and display distinct colors for self vs opponent messages.

### Requirements
- Auto-scroll to bottom of chat container on new message arrival.
- Apply high-contrast bubble styling for system alerts vs player messages.
- Test smooth scrolling on desktop and mobile browsers.

---

## #7: Add React Testing Library test for player readiness toggle button in game lobby

- **Labels**: `complexity:trivial, frontend, testing, good first issue`

- **Complexity**: `100 pts` (Trivial)


### Summary
Add unit test verifying the "Ready / Not Ready" button toggles state and calls event handler.

### Requirements
- Create `src/components/__tests__/LobbyControls.test.tsx`.
- Test click event toggles text from "Ready Up" to "Cancel Ready".
- Verify test passes cleanly with `npm test`.

---

## #8: Optimize canvas board touch target sizes for mobile touchscreens (<768px)

- **Labels**: `complexity:trivial, frontend, ui/ux`

- **Complexity**: `100 pts` (Trivial)


### Summary
Ensure clickable piece tokens meet the minimum 44x44px touch target size guidelines on mobile devices.

### Requirements
- Add invisible touch padding around piece tokens on touch-enabled devices.
- Prevent accidental multi-touch zoom while interacting with the board canvas.
- Verify smooth gameplay on 375px mobile viewport.

---
