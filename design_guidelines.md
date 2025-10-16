# Design Guidelines: Windows XP Web Simulation

## Design Approach

**Reference-Based: Authentic Windows XP Luna Theme Recreation**

This project requires pixel-perfect recreation of Windows XP's iconic "Luna" visual theme. We're not modernizing or interpreting - we're faithfully reproducing the 2001-era interface that defined a generation of computing.

**Core Design Principle**: Authentic nostalgia over modern conventions. Every element should evoke immediate recognition from XP users.

## Color Palette

### Primary System Colors
- **Task Blue**: 210 88% 48% (taskbar, window title bars, selected items)
- **Luna Green**: 75 61% 45% (Start button, accent elements)
- **Window Gray**: 0 0% 93% (window backgrounds, dialog boxes)
- **Desktop Blue**: 205 55% 50% (default desktop background)
- **Border Blue**: 213 73% 38% (active window borders)

### Interactive States
- **Button Face**: 0 0% 85% (default button background)
- **Button Highlight**: 0 0% 100% (button hover/light edge)
- **Button Shadow**: 0 0% 50% (button pressed/dark edge)
- **Selection Blue**: 210 100% 82% (selected text/items background)
- **Menu Hover**: 210 100% 94% (menu item hover state)

### System Indicators
- **Error Red**: 0 85% 45% (error messages, close button hover)
- **Success Green**: 120 60% 35% (success states, active indicators)
- **Warning Yellow**: 45 100% 50% (warning dialogs)
- **Text Black**: 0 0% 0% (primary text, all system fonts)
- **Disabled Gray**: 0 0% 60% (disabled controls, inactive text)

## Typography

### System Fonts (Priority Order)
1. **Primary**: "Tahoma" (8pt for most UI, 9pt for window titles)
2. **Fallback**: "MS Sans Serif", "Segoe UI", sans-serif
3. **Monospace**: "Lucida Console", "Courier New" (for Command Prompt)

### Type Scale
- **Window Titles**: 11px bold (Tahoma)
- **Menu Items**: 11px regular (Tahoma)
- **Button Text**: 11px regular (Tahoma)
- **Body Text**: 11px regular (Tahoma)
- **Desktop Icons**: 11px bold (Tahoma) with text-shadow
- **System Dialog**: 11px regular (Tahoma)

## Layout System

### Spacing Primitives
Use these Tailwind units consistently: **1, 2, 3, 4** (4px, 8px, 12px, 16px)

- **Window padding**: p-1 or p-2 (4px-8px - XP was compact)
- **Button spacing**: px-3 py-1 (12px horizontal, 4px vertical)
- **Icon grid gaps**: gap-4 (16px between desktop icons)
- **Menu items**: py-1 px-3 (compact, authentic spacing)

### Desktop Layout
- **Fixed taskbar**: h-10 (40px) at bottom, always visible
- **Desktop grid**: Icons in 4-5 column grid, align-top, left-to-right flow
- **Window constraints**: Min 200px width, 150px height; max 90vw/90vh

## Component Specifications

### Windows & Dialogs
- **Title Bar**: 28px height, gradient from bright to dark blue, white bold text
- **Title Bar Buttons**: 21x21px minimize/maximize/close with 3D beveled effect
- **Window Border**: 4px solid border with darker outer edge, lighter inner edge
- **Corner Radius**: 8px on top corners only, square bottom corners
- **3D Effect**: All windows have subtle outer border shadow (2px offset)

### Buttons
- **Default State**: Light gray (#D4D0C8) background, 2px raised border (highlight top-left, shadow bottom-right)
- **Hover State**: Lighter background (#E9E5DE), maintain border effect
- **Pressed State**: Inverted border (shadow top-left, highlight bottom-right), 1px inset appearance
- **Default Button**: Blue background (#0078D7) with white text
- **Corner Style**: 3px border-radius for subtle roundness

### Start Menu
- **Width**: 380px fixed
- **Height**: Auto (max-content, up to 75vh)
- **Left Panel**: 60px wide, dark blue gradient (210 90% 25% to 210 90% 35%), Windows XP logo at bottom
- **Right Panel**: White background, user info at top (blue bar, user icon, name)
- **Menu Items**: 32px height, icon (24x24px) + text, hover background (210 100% 94%)
- **Separators**: 1px solid #C6C3BD horizontal lines

### Taskbar
- **Background**: Gradient from #245EDC to #3F8CF3 (horizontal)
- **Start Button**: Green gradient with Windows logo, 94px width, rounded-left
- **Quick Launch**: Icons 24x24px with 2px spacing
- **Open Windows**: Button style entries, max-width 160px, truncate text
- **System Tray**: Icons 16x16px, clock shows HH:MM format, 60px width

### Desktop Icons
- **Icon Size**: 32x32px images
- **Text**: 11px bold white text with 1px black text-shadow on all sides
- **Selection**: Blue highlight background (#3166D5 at 50% opacity) with dotted border
- **Spacing**: 16px gap between icons, 8px from edges

### File Explorer
- **Toolbar**: 32px height, light gray background, button icons 24x24px
- **Address Bar**: 28px height, white input with subtle inset border
- **Sidebar**: 180px width, task panel with blue headers, white backgrounds
- **File List**: Alternating row colors (white/#ECF3FF), 24px row height
- **Icons**: 16x16px for list view, 48x48px for icon view

### Context Menus
- **Background**: Light gray (#F0F0F0) with 1px solid #8A867A border
- **Items**: 24px height, 4px padding, icon + text layout
- **Hover**: Blue background (#0A246A) with white text
- **Separators**: 1px solid #C6C3BD lines between groups
- **Submenu Arrow**: Right-aligned chevron (►) character

### Dialog Boxes
- **Background**: #ECE9D8 (classic dialog gray)
- **Title Bar**: Blue gradient matching windows
- **Buttons**: Right-aligned, 75px width, 24px height
- **Icons**: System icons (error/warning/info) at 32x32px on left
- **Text**: 12px line-height 1.4 for readability

## Application-Specific Styling

### Notepad
- White background (#FFFFFF), black text, monospace font option
- Menu bar with classic File/Edit/Format/View/Help
- Status bar showing line/column numbers

### MS Paint
- Tool palette: 56px width, light gray background, icon grid 2 columns
- Canvas: White background with gray checkerboard for transparency
- Color picker: 28 standard colors + 2 custom color boxes

### Command Prompt
- Black background (#000000), light gray text (#C0C0C0)
- Monospace font (Lucida Console), 12px size
- Green cursor block, blinking animation

### Minesweeper
- Cell size: 24x24px, gray background, 3D beveled borders
- Numbers: Colored by value (blue=1, green=2, red=3, etc.)
- Grid border: 6px raised gray border

### Solitaire
- Card size: 71x96px (classic proportions)
- Green felt background (#007B3A)
- Card backs: Blue pattern with white details

## Animations & Effects

### Minimal XP-Style Transitions
- **Window Open**: Scale from 0.95 to 1 in 150ms (ease-out)
- **Window Close**: Scale to 0.95 and fade in 100ms
- **Button Click**: Instant border invert (no transition)
- **Menu Expand**: Slide down 100ms (ease-in)
- **Hover States**: Instant background color change (no fade)

### Special Effects
- **Clippy Animation**: CSS sprite animation, 200ms frame rate
- **BSOD**: Instant cut to blue screen, no transition
- **Startup Sound**: Triggered on initial page load
- **Error Sound**: Play on dialog popup

## Images & Assets

### Desktop Wallpaper
**Bliss Wallpaper** (Required): The iconic rolling green hills photograph with blue sky. Use high-resolution version (1920x1080 minimum), positioned center-cover on desktop background.

**Alternative Wallpapers** (for right-click menu):
- Autumn leaves pattern
- Blue abstract waves
- Green circuits pattern

### Application Icons
All icons should be 32x32px PNG format with Windows XP style:
- My Computer: Beige desktop computer with blue monitor
- Notepad: Yellow notepad with blue header
- Paint: Colorful palette with brush
- Command Prompt: Black window with white cursor
- Minesweeper: Red bomb icon
- Solitaire: Deck of cards
- Internet Explorer: Blue "e" with orbit

### System Cursors
Use Windows XP arrow cursor (white with black outline). Include pointer, text I-beam, and resize cursors.

## Accessibility Notes
- Maintain text contrast ratios matching XP (which were not WCAG compliant but are part of authentic recreation)
- Keyboard navigation: Tab through windows, Alt+F4 to close, Windows key for Start menu
- Screen reader: Add aria-labels to maintain usability while preserving visual authenticity