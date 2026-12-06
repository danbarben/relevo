# Relevo 3D icons: prompts and JSON

Generator settings for every icon: aspect ratio 1:1, resolution 1K, quality high, transparent background.
Save each PNG in `relevo/app/icons` with the file name shown.

| # | File | Place in the app | Status |
|---|---|---|---|
| 1 | `art-relay.png` | Onboarding welcome | Created and added |
| 2 | `art-school.png` | Kids onboarding, empty school list | Created and added |
| 3 | `art-days.png` | Vacation days onboarding | Pending |
| 4 | `art-kids.png` | Children empty state | Pending |
| 5 | `art-care.png` | Cuidadores empty states | Pending |

## 1. Relay (`art-relay.png`)

```text
A single 3D icon of two small rounded toy-like hands passing a relay baton: one violet (#5e3bc5) baton held at both ends, the hands with simple short sleeves, one teal and one blue.

Style: soft, matte 3D render like a miniature clay toy. Chunky simplified proportions, rounded beveled edges, gentle material texture, subtle satin highlights, very few details, readable at 64px. Camera: three-quarter view from slightly above, near-isometric, everything sharp. Lighting: warm soft studio light from upper left, gentle fill, soft ambient occlusion. Color: warm and moderately saturated, violet #5e3bc5 as the accent. Composition: one tight cluster, centered, filling 80% of the square, nothing cropped. Transparent background, no floor, no cast shadow. No text, letters, numbers, logos, border, scenery or outlines.
```

```json
{
  "file": "art-relay.png",
  "subject": {
    "object": "two toy-like hands passing a relay baton",
    "details": ["violet #5e3bc5 baton held at both ends", "simple short sleeves", "one teal sleeve, one blue sleeve"]
  },
  "style": {
    "render": "soft matte 3D, miniature clay toy",
    "shapes": "chunky, simplified, rounded beveled edges",
    "materials": "gentle texture, subtle satin highlights",
    "detail_level": "very low, readable at 64px"
  },
  "camera": { "view": "three-quarter, slightly above", "projection": "near-isometric", "focus": "everything sharp" },
  "lighting": { "key": "warm soft light, upper left", "fill": "gentle", "occlusion": "soft ambient" },
  "color": { "mood": "warm, moderately saturated", "accent": "#5e3bc5" },
  "composition": { "aspect_ratio": "1:1", "placement": "centered tight cluster", "fill": "80%", "crop": "none" },
  "output": { "resolution": "1K", "quality": "high", "background": "transparent" },
  "avoid": ["floor", "cast shadow", "text", "letters", "numbers", "logos", "border", "scenery", "outlines"]
}
```

## 2. School (`art-school.png`)

```text
A single 3D icon of a child's school backpack in violet (#5e3bc5) with a front pocket, and a short yellow pencil and a small red apple leaning beside it.

Style: soft, matte 3D render like a miniature clay toy. Chunky simplified proportions, rounded beveled edges, gentle material texture, subtle satin highlights, very few details, readable at 64px. Camera: three-quarter view from slightly above, near-isometric, everything sharp. Lighting: warm soft studio light from upper left, gentle fill, soft ambient occlusion. Color: warm and moderately saturated, violet #5e3bc5 as the accent. Composition: one tight cluster, centered, filling 80% of the square, nothing cropped. Transparent background, no floor, no cast shadow. No text, letters, numbers, logos, border, scenery or outlines.
```

```json
{
  "file": "art-school.png",
  "subject": {
    "object": "child's school backpack",
    "details": ["violet #5e3bc5 with a front pocket", "short yellow pencil beside it", "small red apple beside it"]
  },
  "style": {
    "render": "soft matte 3D, miniature clay toy",
    "shapes": "chunky, simplified, rounded beveled edges",
    "materials": "gentle texture, subtle satin highlights",
    "detail_level": "very low, readable at 64px"
  },
  "camera": { "view": "three-quarter, slightly above", "projection": "near-isometric", "focus": "everything sharp" },
  "lighting": { "key": "warm soft light, upper left", "fill": "gentle", "occlusion": "soft ambient" },
  "color": { "mood": "warm, moderately saturated", "accent": "#5e3bc5" },
  "composition": { "aspect_ratio": "1:1", "placement": "centered tight cluster", "fill": "80%", "crop": "none" },
  "output": { "resolution": "1K", "quality": "high", "background": "transparent" },
  "avoid": ["floor", "cast shadow", "text", "letters", "numbers", "logos", "border", "scenery", "outlines"]
}
```

## 3. Calendar (`art-days.png`)

```text
A single 3D icon of a chunky desk calendar with a violet (#5e3bc5) top bar, a blank grid of rounded square tiles with a few tiles highlighted violet, and a small yellow sun resting against one corner.

Style: soft, matte 3D render like a miniature clay toy. Chunky simplified proportions, rounded beveled edges, gentle material texture, subtle satin highlights, very few details, readable at 64px. Camera: three-quarter view from slightly above, near-isometric, everything sharp. Lighting: warm soft studio light from upper left, gentle fill, soft ambient occlusion. Color: warm and moderately saturated, violet #5e3bc5 as the accent. Composition: one tight cluster, centered, filling 80% of the square, nothing cropped. Transparent background, no floor, no cast shadow. No text, letters, numbers, logos, border, scenery or outlines.
```

```json
{
  "file": "art-days.png",
  "subject": {
    "object": "chunky desk calendar",
    "details": ["violet #5e3bc5 top bar", "blank grid of rounded square tiles, a few highlighted violet", "small yellow sun against one corner"]
  },
  "style": {
    "render": "soft matte 3D, miniature clay toy",
    "shapes": "chunky, simplified, rounded beveled edges",
    "materials": "gentle texture, subtle satin highlights",
    "detail_level": "very low, readable at 64px"
  },
  "camera": { "view": "three-quarter, slightly above", "projection": "near-isometric", "focus": "everything sharp" },
  "lighting": { "key": "warm soft light, upper left", "fill": "gentle", "occlusion": "soft ambient" },
  "color": { "mood": "warm, moderately saturated", "accent": "#5e3bc5" },
  "composition": { "aspect_ratio": "1:1", "placement": "centered tight cluster", "fill": "80%", "crop": "none" },
  "output": { "resolution": "1K", "quality": "high", "background": "transparent" },
  "avoid": ["floor", "cast shadow", "text", "letters", "numbers", "logos", "border", "scenery", "outlines"]
}
```

## 4. Children (`art-kids.png`)

```text
A single 3D icon of a sitting teddy bear in warm caramel with a violet (#5e3bc5) scarf, with two small stacked toy building blocks beside it.

Style: soft, matte 3D render like a miniature clay toy. Chunky simplified proportions, rounded beveled edges, gentle material texture, subtle satin highlights, very few details, readable at 64px. Camera: three-quarter view from slightly above, near-isometric, everything sharp. Lighting: warm soft studio light from upper left, gentle fill, soft ambient occlusion. Color: warm and moderately saturated, violet #5e3bc5 as the accent. Composition: one tight cluster, centered, filling 80% of the square, nothing cropped. Transparent background, no floor, no cast shadow. No text, letters, numbers, logos, border, scenery or outlines.
```

```json
{
  "file": "art-kids.png",
  "subject": {
    "object": "sitting teddy bear",
    "details": ["warm caramel fur", "violet #5e3bc5 scarf", "two small stacked toy building blocks beside it"]
  },
  "style": {
    "render": "soft matte 3D, miniature clay toy",
    "shapes": "chunky, simplified, rounded beveled edges",
    "materials": "gentle texture, subtle satin highlights",
    "detail_level": "very low, readable at 64px"
  },
  "camera": { "view": "three-quarter, slightly above", "projection": "near-isometric", "focus": "everything sharp" },
  "lighting": { "key": "warm soft light, upper left", "fill": "gentle", "occlusion": "soft ambient" },
  "color": { "mood": "warm, moderately saturated", "accent": "#5e3bc5" },
  "composition": { "aspect_ratio": "1:1", "placement": "centered tight cluster", "fill": "80%", "crop": "none" },
  "output": { "resolution": "1K", "quality": "high", "background": "transparent" },
  "avoid": ["floor", "cast shadow", "text", "letters", "numbers", "logos", "border", "scenery", "outlines"]
}
```

## 5. Cuidadores (`art-care.png`)

```text
A single 3D icon of two friendly miniature toy figurines shown from the chest up, side by side: a smiling grandmother with grey hair in a bun, round glasses and a teal cardigan, and a smiling young babysitter in a violet (#5e3bc5) sweater.

Style: soft, matte 3D render like a miniature clay toy. Chunky simplified proportions, rounded beveled edges, gentle material texture, subtle satin highlights, very few details, readable at 64px. Camera: three-quarter view from slightly above, near-isometric, everything sharp. Lighting: warm soft studio light from upper left, gentle fill, soft ambient occlusion. Color: warm and moderately saturated, violet #5e3bc5 as the accent. Composition: one tight cluster, centered, filling 80% of the square, nothing cropped. Transparent background, no floor, no cast shadow. No text, letters, numbers, logos, border, scenery or outlines.
```

```json
{
  "file": "art-care.png",
  "subject": {
    "object": "two toy figurines from the chest up, side by side",
    "details": ["smiling grandmother, grey hair in a bun, round glasses, teal cardigan", "smiling young babysitter in a violet #5e3bc5 sweater"]
  },
  "style": {
    "render": "soft matte 3D, miniature clay toy",
    "shapes": "chunky, simplified, rounded beveled edges",
    "materials": "gentle texture, subtle satin highlights",
    "detail_level": "very low, readable at 64px"
  },
  "camera": { "view": "three-quarter, slightly above", "projection": "near-isometric", "focus": "everything sharp" },
  "lighting": { "key": "warm soft light, upper left", "fill": "gentle", "occlusion": "soft ambient" },
  "color": { "mood": "warm, moderately saturated", "accent": "#5e3bc5" },
  "composition": { "aspect_ratio": "1:1", "placement": "centered tight cluster", "fill": "80%", "crop": "none" },
  "output": { "resolution": "1K", "quality": "high", "background": "transparent" },
  "avoid": ["floor", "cast shadow", "text", "letters", "numbers", "logos", "border", "scenery", "outlines"]
}
```
