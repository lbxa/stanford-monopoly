# Stanford square cards

Codex used its built-in image generator to make four sheets of ten
illustrations. They depict the simulator’s campus and events. The scenes
are artistic interpretations, so details such as the buses and buildings
may differ from Stanford today.

Each sheet follows [board order](../app/squares.json) from left to right,
then top to bottom. [SquareArt](../app/SquareCard.tsx) centers the same
illustration in the ranking thumbnail, the full card and the next-roll
gallery. The app draws names, board numbers and simulated probabilities
separately. Each sheet has two local WebP versions made from its original
PNG. The rankings use 176 × 220 thumbnails at quality 68. Opening a card
loads the 1122 × 1402 artwork at quality 76 for the card and its destinations.

| Board squares | Image |
| --- | --- |
| 0–9 | [Palm Drive through Cantor Arts](../app/campus-00.webp) |
| 10–19 | [Study Hall through Green Library](../app/campus-10.webp) |
| 20–29 | [The Oval through Stanford Stadium](../app/campus-20.webp) |
| 30–39 | [Detour through Stanford Mall](../app/campus-30.webp) |

## Image prompts

Each generation used the same opening followed by one set of five rows.

### Shared opening

```text
Create ONE finished print-quality sprite atlas for Stanford campus property cards. Portrait orientation 4:5. It must be an exact 2 COLUMN by 5 ROW full-bleed grid of TEN separate landscape illustrations, each exactly the same width and height. Each illustration is WIDE, about 2:1 ratio. Use the full sheet. Hard straight vertical cut down the exact center. Four invisible straight horizontal cuts at precisely 20%, 40%, 60%, 80%. Scenes meet edge-to-edge, no dividers, no gutters, no margin, no rounded corners, no overlap. Everything is ART ONLY, no graphic overlays, no icons, no text, no numbers, no signatures or logos anywhere.

Art direction: A highly collectible set of vintage 1930s California travel lithographs, expertly art directed. Quiet luminous afternoon. HAND-PAINTED gouache screenprints with elegant precise architectural drawing, crisp broad flat color shapes, subtle ink grain and exquisite miniature details. Graphic, sophisticated, clear when printed small. Stanford University Palo Alto. Emphasize deep forest and olive trees framing warmly lit sandstone California mission arches with cardinal terracotta roofs, golden grasses, teal-blue skies, warm ivory clouds and blue-green California hills. Rich saturated color, distinctive large hero motif per scene. Use striking compositions with a clear foreground, middle and far distance. Put the defining subject in the CENTRAL HALF of each cell so that it can crop a bit around all edges and still read effortlessly. Keep each cell its own image. No collage within any cell. No photo, no 3D, no fake handwriting, no letters, no labels or type of any kind. Each row has exactly two independent scenes, as specified here from top to bottom:
```

### Squares 0–9

```text
Row 1 LEFT: Palm Drive, a long red road converging between two rows of tall California palms to Stanford's Memorial Church in the distance, blue hills. RIGHT: Old Union, close low cream stucco Spanish Revival student building with graceful balcony, central arched portico, red clay tile roofs, sunny courtyard and shade trees.
Row 2 LEFT: A large ivory envelope with a crimson wax seal, among letter paper on a wooden table with sunlit campus arcades and palm in the distance, a still life. RIGHT: White Plaza, a big circular low stone fountain with water jets in a sunny student plaza, a red bicycle and leafy plane trees by ochre academic buildings.
Row 3 LEFT: A black graduation cap with golden tassel and a neat stack of golden coins on a book, against the distant campus at sunset. RIGHT: a bright cardinal-red and cream campus shuttle bus coming toward the viewer on a green oval road lined with tall palms, in daylight.
Row 4 LEFT: Frost amphitheater, sweeping semicircular terraced green lawn leading down to an outdoor concert stage between tall eucalyptus, golden light. RIGHT: the big American football rivalry game, a single old fashioned stitched brown American football lying on bright grass with a cardinal scarf, blurred stadium filled with red banners behind.
Row 5 LEFT: Bing Concert Hall, a graceful curving wooden contemporary concert hall interior with honey colored acoustic panels and warm stage lights, a single black grand piano onstage. RIGHT: Cantor Arts Center, a grand neoclassical white museum facade, ornate triangular pediment, broad frontal staircase, many classical columns, cypress trees.
```

### Squares 10–19

```text
Row 1 LEFT: Study Hall. A large open antique book and a glowing green banker's lamp on a walnut desk in a library, sunlight and palm trees seen through tall arched windows. RIGHT: Rodin Garden. A powerful dark bronze sculptured hand with bent fingers on a white plinth amid cypress trees, ochre campus arcade in background.
Row 2 LEFT: rows of glittering blue solar panels in a sun-drenched golden California meadow near the green foothills under open blue sky. RIGHT: The Knoll. A romantic Spanish revival mansion atop a rolling grassy hill, gabled red roofs and a square cream lookout tower among tall cypress and oak trees.
Row 3 LEFT: Arizona cactus garden, sunlit tall branched saguaro cacti, blooming prickly pear and agave among warm rocks. RIGHT: A red and cream shuttle bus with a broad side window driving left past the west campus eucalyptus grove and grassy foothills in late afternoon.
Row 4 LEFT: Stanford Memorial Church, iconic ornate triangular golden mosaic gabled facade with 3 Romanesque arches, round window and small roof cross, framed by palm trees, front view. RIGHT: a rich red mailbox overflowing with cream letters, one with a gold wax seal, against a sunny tan alumni villa with terracotta tile roof.
Row 5 LEFT: iconic Stanford Hoover Tower, a single very tall narrow square pale sandstone art deco campanile, slender vertical recessed piers, 3 high arched openings at the top below its small terracotta domed cap and lantern, framed by dark trees, sunlit warm sky. RIGHT: Green Library's grand deeply layered Romanesque round carved stone entrance arch, red roof, ivy, flanking symmetrical windows, two shade trees.
```

### Squares 20–29

```text
Row 1 LEFT: The Oval, a wide green elliptical campus lawn with a red and ivory circular flowerbed, avenue of palms leading toward the Main Quad in the distance. RIGHT: Gates building, modern four-storey pale sandstone computer science building with a large central blue glass atrium, open rectangular framing, red tile overhangs, slender palms.
Row 2 LEFT: festive alumni reunion in a tree-lined courtyard, long banquet tables under a canopy of lights, rich cardinal pennants and lanterns at twilight. RIGHT: Huang Engineering Center, modern pale stone pavilion with wide low hipped terracotta tile roof and tall glass facade with projecting steel sun shades over a stepped courtyard.
Row 3 LEFT: Main Quad at Stanford, iconic long row of repeating sandstone Romanesque round arches receding in perspective beneath red terracotta roof in warm golden sunlight, a tall palm and the mission church at the end of the arcade. RIGHT: a vintage red and cream campus shuttle bus turning right by a sandstone arcade with a glimpse of Hoover Tower behind in morning light.
Row 4 LEFT: Maples Pavilion basketball arena, glossy maple indoor basketball court with cardinal red stadium seats and a dramatic big red hoop and white net in foreground. RIGHT: a baseball diamond with reddish base paths and green field, viewed down from behind home plate, grandstand at edges, lights with eucalyptus behind.
Row 5 LEFT: Lake Lagunita, blue shimmering lake with reeds, a white egret, sprawling live oak, California golden grassy hills. RIGHT: Stanford Stadium, panoramic view of an open-air American football stadium bowl with bright red seats, green yard lines and yellow goal posts, distant hills and blue sky.
```

### Squares 30–39

```text
Row 1 LEFT: Detour. Bold orange and ivory striped construction barricade and orange cones blocking a path to a sunny sandstone campus arch. RIGHT: The Dish. A gigantic white lattice radio telescope dish on steel supports tilted up on golden rolling hills against a deep blue sky, single giant subject.
Row 2 LEFT: Jasper Ridge. A winding trail through tawny California hills with scattered dark live oaks, wildflowers, hazy blue mountain ridges and soft clouds. RIGHT: Faculty Mail. Antique oak wall of little brass mail cubbies behind a stack of letters and a gold fountain pen, cozy window light, a red sealed envelope resting in the foreground.
Row 3 LEFT: The Farm. A traditional red wooden barn with cream trim, white fence and neat vegetable rows at a lush California teaching farm with foothills. RIGHT: a red and cream campus shuttle bus curving toward the viewer under big palm silhouettes, warm pink sunset over the southern foothills.
Row 4 LEFT: Commencement. Several black graduation mortarboards with gold tassels soaring high in a sunny turquoise sky above distant palm trees and sandstone arches. RIGHT: Memorial Hall, cream sandstone auditorium with a dramatic soaring tall recessed triple arch red door entry and tiled gable roof, low wings, palms and deep shadows.
Row 5 LEFT: Lab Fees. Luminous blue and gold liquid in scientific flasks, a chemistry laboratory still life on a table with a microscope in front of an arched window. RIGHT: an elegant open-air California shopping promenade of modern vitrines and red and ivory striped awnings, bank of vibrant red flowers, a fountain, palm trees.
```
