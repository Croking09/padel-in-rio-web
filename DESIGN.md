# Pádel in Río design system

Use this guide when building or reviewing the web app and installed PWA. Keep scores easy to scan, make actions feel immediate and reserve visual emphasis for what the player or administrator needs next.

## How to use this guide

- **Current** describes behavior available in the linked code. A pattern may still be local to one screen.
- **Target** records the direction for new work and future migrations. Some screens already follow it. A target value or role does not imply a CSS utility, component or prop exists.

Start with the closest existing component and its variants. For example, use `SelectTrigger` and `SelectContent` for a season picker. The panel already provides glass. Adding blur to the trigger or its container would duplicate the effect.

[Global CSS](src/app/globals.css) owns token values and shared utilities. [UI primitives](src/shared/components/ui/) own default interactions and variants. [Shared components](src/shared/components/) compose recurring patterns. Features own data, wording and domain decisions. Follow [AGENTS.md](AGENTS.md) for implementation and verification.

## Color, shape and elevation

**Current.** The app uses one dark palette regardless of system appearance. Tailwind exposes semantic colors through `@theme inline`. The base radius is `0.875rem` with derived steps. Controls typically use `rounded-md`, cards and dialogs use `rounded-xl`, and the floating navigation uses `rounded-full`.

| Role | Use |
| --- | --- |
| `background`, `foreground` | Page and primary text |
| `card`, `card-foreground` | In-flow content |
| `popover`, `popover-foreground` | Floating content and its opaque fallback |
| `primary`, `primary-foreground` | Brand, main action and selected navigation |
| `secondary`, `muted`, `accent` | Secondary controls, quiet surfaces and interaction emphasis |
| `muted-foreground` | Supporting text |
| `border`, `input`, `ring` | Separation, control boundaries and focus |
| `success`, `warning`, `destructive` | Outcomes, caution, errors and harmful actions |

[Button](src/shared/components/ui/button.tsx) and [Badge](src/shared/components/ui/badge.tsx) pair filled success surfaces with `text-success-foreground`. Warning badges use `text-warning-foreground`. Cards use `elevation-card` (shadow-xs) and floating panels use `elevation-panel` (shadow-md). Shared dialogs use `z-dialog` (50) and popups use `z-popup` (60).

**Target.** Pair each filled status surface with its matching foreground. Communicate status with words or icons alongside color. Use a subtle edge and minimal shadow for cards, a medium shadow for floating panels and a dimmed backdrop for dialogs.

The mobile bar uses `z-navigation` (40). Keep menus above their owning surface, including inside dialogs. Account for the portal's stacking context when positioning a popup.

## Surfaces and glass

**Current.** `glass-panel` mixes the background color with transparency and adds a highlight. Shared tokens control `--glass-blur` (10px), `--glass-saturation` (135%) and three opacity levels. The opaque fallback covers unsupported filters and reduced transparency. Text and icons retain their opacity.

| Surface | Current implementation | Target |
| --- | --- | --- |
| Header, footer, tables, in-flow cards | Solid, including [Card](src/shared/components/ui/card.tsx) with `solid` or `inset` | Keep solid |
| Inputs and closed triggers | Often transparent over the parent | Keep integrated with the parent, without independent glass |
| Open select, combobox, menu and popover | `glass-popup`, 62% base color by default | Keep opaque exceptions for overlapping surfaces |
| Floating bottom bar | `glass-navigation`, 76% secondary color | Keep 76% |
| [Map card](src/features/home/components/locationCard.tsx) | `surface="overlay"` with `--glass-opacity-floating` (76%) | Keep the popover base color |
| [Dialog](src/shared/components/ui/dialog.tsx) and [AlertDialog](src/shared/components/ui/alert-dialog.tsx) | `glass-dialog`, 90% over a dimmed backdrop without blur | Keep nested panels opaque |
| Tooltip and Sonner notification | Solid, high contrast | Keep solid |

`glass-popup` builds on `glass-panel` and switches to `glass-opaque` for dropdown submenus and while a dialog or alert dialog is open. Nested `glass-dialog` panels also become opaque. The map uses `--glass-opacity-floating` independently of the navigation color.

**Target.** Apply glass to one layer at a time. When a panel opens over existing glass, use an opaque surface where needed to prevent stacked blur. Preserve contrast over busy content and respect reduced transparency independently of reduced motion.

## Typography and numbers

**Current.** [Root layout](src/app/layout.tsx) loads Inter for headings and body text and JetBrains Mono for code. Editorial pages commonly use 4xl titles and 2xl section headings. [Markdown documents](src/app/css/typeset.css) have their own reading rhythm.

The following utilities are available now. Size changes start at `md`. [CardTitle](src/shared/components/ui/card.tsx) defaults to `type-card-title` through the component layer so explicit utility classes take precedence. Small cards retain a compact title. [Table](src/shared/components/ui/table.tsx) uses tabular numbers by default.

| Utility | Mobile | Wider screens | Weight |
| --- | --- | --- | --- |
| `type-display` | 4xl | 5xl | Bold |
| `type-page-title` | 3xl | 4xl | Bold |
| `type-section-title` | 2xl | 2xl | Semibold |
| `type-card-title` | lg | xl | Semibold |
| `type-body` | base | base | Regular |
| `type-label` | sm | sm | Medium |
| `type-caption` | xs | xs | Regular |

**Target.** Adopt these visual roles independently of the HTML heading level. Choose heading levels by document structure. Align comparable scores, standings and statistics with `tabular-nums`. Keep player names and results legible. Reserve uppercase for short labels and brand treatments.

## Page layout and spacing

**Current.** Tailwind provides the spacing scale. `content-section` combines a bordered card surface with `p-5 sm:p-8`. Card spacing uses steps 6 and 4 for default and small sizes. League and tournament views share `page-gutters` with loading states. The [members page](src/app/admin/asociacion/socios/page.tsx) owns the outer container and leaves internal padding to the table card.

### Sizing units

**Required.** Use `rem` for fixed UI lengths, including text, icons, controls, spacing, layout limits and responsive thresholds. Prefer Tailwind utilities backed by rem tokens. Use relative sizing for fluid layout. Reserve pixels for fine visual details such as strokes, corner radii and blur, or external APIs requiring pixel values. Document and report UI sizes in `rem`.

**Existing exception.** The member table and its loading skeleton still use pixel widths. Migrate them together to keep columns aligned.

### Responsive foundations

**Current.** [`page-gutters`](src/app/globals.css) keeps at least 1rem on each side and grows continuously with the containing block. Padding absorbs extra width beyond `--page-content-max` (84rem), so a full-width background can extend to the edges. Both sides respect the larger horizontal safe-area inset. The examples assume no safe-area inset.

| Available width | Padding per side | Content width |
| --- | --- | --- |
| 24.375rem | 1rem | 22.375rem |
| 48rem | 2rem | 44rem |
| 64rem | 3rem | 58rem |
| 80rem | 4rem | 72rem |
| 96rem and wider | At least 6rem | 84rem |

- Keep `page-gutters` on a single full-width wrapper. Apply narrower reading or form limits inside it. Avoid adding another set of horizontal page margins to the inner content.
- The header and footer use `page-gutters` to align with the main content.
- [Dialog](src/shared/components/ui/dialog.tsx) and [AlertDialog](src/shared/components/ui/alert-dialog.tsx) default to a maximum height of `calc(100dvh - 2rem)` with internal scrolling. The shared `--dialog-spacing` adapts padding and gaps from 1rem to 1.5rem. Keep custom scroll regions bounded when overriding the default.
- [DatePicker](src/shared/components/ui/date-picker.tsx) stacks the optional time input below the date when its container is narrower than 20rem. The calendar scrolls within the space reported by Base UI. [Fields](src/shared/components/ui/field.tsx) can shrink inside grids and long [select](src/shared/components/ui/select.tsx) options can wrap in the open panel.

**Target.** Use viewport breakpoints for page structure and container queries for controls embedded in cards or dialogs. Choose column counts from the space each item needs, including gaps and padding. Keep input density independent of viewport width.

### Public interface

**Current.** The public layout uses the following rules across desktop, tablet and phone sizes.

| Area | Responsive behavior |
| --- | --- |
| [Header](src/app/_components/header.tsx) | Below `lg` (64rem), keep account and installation actions in a wrapping row. At `lg`, the primary menu takes its intrinsic width between two flexible columns. |
| [Bottom navigation](src/app/_components/bottomBar.tsx) | Below `lg`, only the floating panel captures pointer events. Mark the current destination with a primary icon, foreground label and short primary underline. Keep the glass visible behind every item. The panel widens on tablets. At heights up to 30rem, the `short-viewport` variant puts labels beside icons. Below 40rem wide in that compact mode, labels remain available to screen readers. |
| [Footer](src/app/_components/footer.tsx) | Stack sections below `md`. At `md`, center the social links between the logo and the policy link. Each social icon and label form one touch target. |
| [Installation tutorial](src/app/_components/installTutorialCarousel.tsx) | In short viewports, show text and image side by side when the tutorial has at least 20rem available. Keep the dialog scrollable. |
| [Home](src/app/page.tsx) | The carousel and its skeleton share `--hero-height` from `home-hero`. Size against the small viewport height, reserving room for navigation and the header. |
| [Home statistics](src/features/home/components/iconCard.tsx) | Center square cards and placeholders with a 9rem size cap and 0.75rem padding. Use one column below 17rem, two from 17rem and four from 38rem of available width. Use `gap-6` for one or two columns and 2–3rem between four columns. |
| [Map](src/features/home/components/mapSection.tsx) | Use cooperative gestures so the page can scroll over the map. The map grows to fit its information card. The card actions share a row only when their container reaches 17rem. |
| Editorial pages | Association, team and cookie policy use one `page-gutters` wrapper and a `max-w-4xl` reading column. Center the [team photo](src/app/equipo/page.tsx) at 90% of the column width, capped at 36rem, and preserve its aspect ratio. |

The floating bar reappears at the end of the page. Its `--navigation-offset` includes the bottom safe area. The footer, scroll destinations and home media share `--navigation-clearance`, which reserves 7rem below `md`, 8rem on tablets or 5rem in short viewports, plus the inset. It resolves to zero with desktop navigation.

The header adds the top safe-area inset to its padding. The floating navigation uses the larger horizontal inset on both sides. From `lg`, the footer adds the bottom inset to its own padding. The 404 page, maintenance page and maintenance notice use `page-gutters` for the same horizontal protection.

### Competition and administration layouts

**Current.** The widths below refer to available content after page padding. A tablet in split view can use a narrower layout than the same device in full screen. Keep the same grid and container names in loading states.

| Area | Responsive behavior |
| --- | --- |
| [Section navigation](src/shared/components/section-nav.tsx) | Use compact ghost links with 2rem minimum height and 2.75rem on coarse pointers. Mark the current page with foreground text and a thin primary underline. Keep links on one horizontally scrollable row with single-line labels. Keep the season selector outside the scroll area and full width below `sm`. |
| [League](src/app/liga/partidos/page.tsx) and [tournament matches](src/features/tournaments/components/matches/match-list.tsx) | Use `competition-grid` for category tables and match cards. Tracks start at 21rem or the full available width when narrower. With standard gutters and a 16px root, 768px and 1024px fit two columns, and 1280px fits three. |
| [Standings](src/features/league/components/standings-table.tsx) | Keep all four statistics visible in the table. Compact cells below 24rem, widen numeric columns at 24rem and 32rem, and let names wrap. The general standings are capped at 48rem. In Ascensor, distribute spare height across player rows so adjacent tables fill their cards when names wrap. |
| [Assignment board](src/features/league/components/admin/generator/assignment-step.tsx) | Use two categories at 43rem and three at 68rem. Within a category, use two player slots per row from 21rem. Preserve drag handles, full names and selection without dragging. |
| [Match preview](src/features/league/components/admin/generator/matchday-categories.tsx) | Show two categories at 41rem and three at 62rem. Keep long names readable before confirmation. |
| [League result entry](src/features/league/components/admin/resultados/results-form.tsx) | Align attendance controls at 34rem within the attendance panel. Display three editable sets side by side from 56rem. The read-only dialog fits as many 16rem set cards as its body allows. |
| [Seasons](src/features/league/components/admin/temporadas/create-season-button.tsx) | The month picker switches to two columns at 22rem. Existing season cards fit months in tracks starting at 13rem. |
| [Tournament registration](src/features/tournaments/components/inscripcion/form.tsx) | Use a full-width form capped at 42rem. Place players side by side from 32rem. |
| [Tournament creation](src/features/tournaments/components/admin/create-torneo-form.tsx) | Use two equal columns for paired fields when the field group reaches 32rem. Below that width, give each field the full row. |
| [Tournament matches](src/features/tournaments/components/matches/match-card.tsx) | Stack scores below each pair when the card body is narrower than 20rem. Let sets wrap. Use the same threshold for loading placeholders. |
| [Members](src/features/members/components/admin/members-table/columns.tsx) and registrations | Keep filtering, creation and pagination outside the horizontal scroll area. The member table and its loading skeleton share a 512px minimum width. Tournament registrations reserve 36rem. Wrap long names inside cells. |
| [Maintenance](src/features/maintenance/components/maintenance-settings.tsx) | Below 24rem, show the route above its controls. Keep the switch and both actions reachable. |
| [Authentication](src/features/auth/components/verification-form.tsx) | Keep the narrow reading column. Allow long account details to wrap and code slots to shrink together. Limit the [account menu](src/features/auth/components/avatar-menu.tsx) to the available width and wrap long email addresses. |

### Page patterns

**Target.** Choose a layout by content. The names below describe composition patterns. Use the linked pages as examples.

| Pattern | Existing reference | Layout direction |
| --- | --- | --- |
| Landing | [Home](src/app/page.tsx) | Full-width media, readable statistics and clear section breaks |
| Editorial | [Association](src/app/asociacion/page.tsx), [team](src/app/equipo/page.tsx) | Centered introduction, bounded reading column, generous section spacing |
| Application | [Configuration](src/app/admin/config/page.tsx), [generator](src/app/admin/liga/generator/page.tsx) | Start with `page-gutters py-8` and `gap-6` |
| Dense data | [Members](src/features/members/components/admin/members-table/member-list.tsx) | Use available width, keep filters reachable and contain horizontal scrolling within the data region |
| Authentication | [Login](src/app/auth/login/page.tsx) | Center a narrow `max-w-sm` form with room for validation messages |

Let one container own page gutters. Keep the same width and alignment during loading, empty, filtered, error and populated states. The [tournament list](src/features/tournaments/components/tournament-list.tsx) and its [skeleton](src/features/tournaments/components/tournament-list-skeleton.tsx) share the same gutters, including when there are no tournaments.

Use spacing steps 1–2 for closely related elements, 3 for compact groups, 4 for form fields, 6 for functional blocks, 8 between sections and 12–16 for editorial breaks.

## Interaction, density and motion

**Current.** Default buttons, icon buttons, inputs and select triggers use 2.25rem controls and grow to 2.75rem for coarse pointers. Large buttons grow from 2.5rem to 2.75rem. Extra-small and small buttons stay at 1.5rem and 2rem, including icon variants. Small select triggers grow from 2rem to 2.25rem. Calendar cells and input group actions retain compact sizing.

`press-feedback` brightens enabled buttons and button-styled links by 15% during a press. Scale returns with a slight overshoot using `ease-release`. Popup triggers keep their position and change border color. Dialog controls inherit the same treatment. Checkboxes reveal the check mark, switches move the thumb and select and combobox chevrons rotate when expanded. Reduced motion keeps immediate state changes.

Small popups use normal timing and dialogs use slow timing. The mobile bar uses slow movement and normal color transitions. [NavigationFeedback](src/shared/components/navigation-feedback.tsx) delays its pending indicator by 150ms and respects reduced motion.

- `navigation-indicator` animates the underline from its center when `aria-current` changes to `page` or `location`. Desktop and section links use button press feedback. On the floating bar only the icon scales, keeping the label and tap target stable.
- `action-feedback` gives text links a pressed color and visible keyboard outline. Use it for authentication, document and footer links. Plain contact text remains static.
- `card-feedback` applies the card scale to a single actionable surface such as the [season header](src/features/league/components/admin/temporadas/season-card-header.tsx). For cards with independent actions, animate only the controls. Home statistics remain static. [Assignment targets](src/features/league/components/admin/generator/category-box.tsx) change color without scaling the drag area.

The density tokens expose `h-comfortable` (2.75rem) and `h-compact` (2.25rem). The press scales are available as `--press-scale-button`, `--press-scale-icon` and `--press-scale-card`. These tokens only affect components that reference them.

**Target.** Provide immediate feedback for touch and mouse. Use hover only where supported, preserve visible keyboard focus and provide equivalent activation feedback. Choose by input capability and task density. Aim for 2.75rem touch targets, including icon buttons. Keep compact controls around 2.25rem and menu rows around 2–2.25rem where space is constrained and targets remain easy to reach.

| Element | During press | After activation |
| --- | --- | --- |
| Button or icon button | Scale to 0.95 or 0.9 respectively | Restore on release or cancellation |
| Interactive card surface | Scale to 0.98 | Restore on release and preserve the expanded or selected state |
| Row, tab or drag target | Change background | Preserve selection or drop state |
| Popup trigger | Change background or border | Indicate expanded state |
| Mobile navigation | Scale the icon to 0.9 and tint the target | Restore the icon and underline the current destination |
| Checkbox or switch | Respond immediately | Keep the checked state visible |
| Informational card | No press or hover movement | Remain static |

Avoid transforming large regions or moving drag targets. Disabled controls receive no press feedback. Never delay the action for an animation.

| Available transition utility | Intended use |
| --- | --- |
| `duration-instant` (0ms) | Immediate changes and reduced-motion alternatives |
| `duration-press` (60ms) | Press feedback |
| `duration-fast` (100ms) | Short state changes |
| `duration-normal` (150ms) | Hover, selection and small overlays |
| `duration-release` (210ms) | Restore pressed scale with `ease-release` |
| `duration-slow` (250ms) | Dialogs and navigation |
| `duration-extended` (300ms) | Exceptional long-distance movement |

Use `ease-entrance` for entrances, `ease-exit` for exits and `ease-state` for state changes. Exits should be at least as fast as entrances. Transition only the properties involved. Prefer transforms and opacity for movement.

Reduced motion sets the shared durations to 0ms and press scales to 1. Components with independent transitions, animations or autoplay still need explicit handling. Remove nonessential movement and keep clear static state cues.

## Contact icons

**Current.** The [footer contact icons](src/shared/components/icons/contact-icons.tsx) use local assets at `size-8`. Each image has an empty alternative beside visible text. WhatsApp displays the number as plain text without a link or interaction feedback.

- [Instagram brand resources](https://www.meta.com/brand/resources/instagram/instagram-brand/) supply the original gradient glyph (`Instagram_Glyph_Gradient.png`). Next.js optimizes it for the displayed size.
- [WhatsApp brand resources](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/) supply the green digital glyph (`Digital_Glyph_Green_RGB_2026.svg`).
- [Google Workspace](https://workspace.google.com/products/gmail/) supplies the [multicolor Gmail icon](https://www.gstatic.com/images/branding/productlogos/gmail_2026/v2/web/192px.svg).

## Primary action icons

**Current.** The main action of a page, section, form or dialog pairs a meaningful icon with a visible Spanish label. This includes button-styled links and destructive confirmations. Keep both visible on narrow screens. Secondary actions such as “Cancelar” may use text alone.

Place the icon before the label with `aria-hidden="true"` and `data-icon="inline-start"`. Let the shared button handle sizing and spacing. Use the existing brand mark for provider actions such as “Continuar con Google”.

| Action | Lucide icon |
| --- | --- |
| Create or add, including entering a new league or tournament result | `Plus` |
| Edit an existing item or save changes | `Pencil` for editing, `Save` for saving |
| Confirm or verify | `Check` |
| Delete | `Trash2` |
| Activate or deactivate a member | `UserCheck` or `UserX` |
| View details or retry a failed action | `Eye` for viewing, `RotateCw` for retrying |

Keep the same icon for an action in its trigger and confirmation. When the action changes, update the icon and label together. The [match form](src/features/tournaments/components/matches/match-form.tsx) switches between creation and saving. While pending, `PendingButton` replaces the icon and text with a loader and a visible progress label. Compact row controls may use an icon alone with an accessible name.

## Loading, submission and outcomes

**Current.** [EmptyState](src/shared/components/empty-state.tsx) supports default, compact and filtered layouts. Skeletons, inline field errors, [ContentError](src/shared/components/content-error.tsx) and Sonner serve different needs. [Tournament results](src/features/tournaments/components/matches/result-form.tsx) and [league results](src/features/league/components/admin/resultados/results-form.tsx) guard repeat submission, disable editing while pending and show a saving label. The tournament dialog also blocks dismissal while saving. These UI guards cover the current interaction. Persistence rules remain server-owned.

[PendingButton](src/shared/components/pending-button.tsx) composes a text button with a feature-owned `pending` flag and Spanish `pendingLabel`. It disables the button, sets `aria-busy` and shows the label with a motion-aware loader. The feature still owns submission guards, errors and completion.

**Target.** Distinguish the press, the wait and the outcome.

1. Acknowledge activation immediately. While saving, prevent repeat submissions and expose a visible pending label such as “Guardando…”. Use a spinner as a supplement. Announce progress where appropriate and mark updating regions with `aria-busy`.
2. Show the updated content on success. Use Sonner for global confirmations when useful. Keep field errors beside their inputs and offer recovery for failed content loads.
3. Use a regular dialog for editing and an alert dialog for consequential confirmations. Name the action explicitly, for example “Activar” or “Desactivar”. Match its severity to the consequence. [Member actions](src/features/members/components/admin/member-actions.tsx) use a primary action for activation and a destructive action for deactivation. [Maintenance settings](src/features/maintenance/components/maintenance-settings.tsx) use an alert dialog to confirm route deletion.

Mirror the layout with skeletons on initial load. After loading, keep headings, filters and creation actions available. Use default empty states for empty collections, compact inside tables or cards and filtered when a search hides all results. Use the native empty slot in a combobox.

## Navigation and accessibility

**Current.** [SectionLinkItem](src/shared/components/section-link-item.tsx) highlights exact pathname matches and sets `aria-current="page"` in section navigation. The [mobile bar](src/app/_components/bottomBar.tsx) and [desktop links](src/app/_components/navBar.tsx) share [route matching](src/app/_components/navigation-items.ts). Exact destinations use `aria-current="page"` and related routes use `location`. The mobile bar respects the safe area and becomes visible immediately when a descendant receives focus.

The [shared carousel](src/shared/components/ui/carousel.tsx) uses Spanish control labels and sets Embla's movement duration to zero for reduced motion. The [home carousel](src/features/home/components/carousel.tsx) offers previous and next controls, a position indicator and pause/resume during automatic rotation. It starts in manual mode with reduced motion. Home photos are decorative. Keep meaningful image content accessible elsewhere if the artwork changes.

[PageControls](src/shared/components/page-controls.tsx) provides local pagination for [DataTable](src/shared/components/ui/data-table.tsx). Pass a one-based `page`, `pageCount` and `onPageChange`. It shows a sliding window of up to three page numbers, disables unavailable directions and hides for a single page or less. The [tournament list](src/features/tournaments/components/tournament-list.tsx) uses the same controls.

**Target.**

- Identify the current location visually and with appropriate `aria-current` semantics. Keep keyboard focus visible, including when a hidden bar receives focus. Distinguish the current destination from a pending navigation.
- Keep pagination bounded on narrow screens. Use real links for destinations and buttons for local page changes. Make unavailable controls semantically inactive.
- Provide accessible carousel controls, including pause for autoplay. Start in manual mode with reduced motion. Preserve mouse, touch and keyboard-accessible alternatives to dragging on the assignment board.
- Write all interface text in Spanish (Spain), including alternative text, icon labels, hidden instructions and empty states. Use Lucide for general actions and existing brand assets for brand marks.

## Adoption and maintenance

The [global foundations](src/app/globals.css) and [shared components](src/shared/components/) are in place. Feature adoption covers the public site, authentication, members, maintenance, league, tournaments and their administration views. Use the linked implementations as references for future screens.

- Use [login](src/features/auth/components/login-form.tsx) as a reference for distinguishing concurrent action choices. Only the selected action shows its pending label.
- Keep icon-only actions named while pending. The [registration toggle](src/features/tournaments/components/admin/toggle-inscriptions-button.tsx) combines an accessible label, busy state and motion-aware icon.
- Preserve compact exceptions for dense controls. Match skeleton heights to the corresponding control at each pointer density. Keep mouse and touch dragging and keyboard selection available on the assignment board.

When a target ships, update the corresponding **Current** description, link the implementation and keep remaining exceptions visible. Retire completed migration items.

Treat shadcn primitives as locally maintained source. Compare upstream changes before merging them. Preserve Base UI composition, data slots, local variants, Spanish labels and shared utility classes. Keep application-specific behavior such as `PendingButton` and `PageControls` outside the generated primitives.

When a Server Component uses a Base UI trigger that already renders a button, apply `buttonVariants` directly to the trigger. Passing `render={<Button />}` across the server/client boundary can produce different classes and data slots during hydration. See the [installation trigger](src/app/_components/header.tsx) and [standings legend](src/features/league/components/standings-legend.tsx). Composition within a client subtree can still use `render`.
