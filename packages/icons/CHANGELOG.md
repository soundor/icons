# @soundor/icons

## 1.0.0

### Major Changes

- a489f95: Update the icons from their upstream sources.

  1 icon(s) removed or renamed, a breaking change:

  - `@soundor/icons/lucide` `RectangleLandscapePlay`

  72 icon(s) added:

  - `@soundor/icons/lucide` `AppWindowMacMinus`
  - `@soundor/icons/lucide` `AppWindowMacPlus`
  - `@soundor/icons/lucide` `AppWindowMinus`
  - `@soundor/icons/lucide` `AppWindowPlus`
  - `@soundor/icons/lucide` `Balcony`
  - `@soundor/icons/lucide` `Baseball`
  - `@soundor/icons/lucide` `Basketball`
  - `@soundor/icons/lucide` `BeachBall`
  - `@soundor/icons/lucide` `BowlChopsticks`
  - `@soundor/icons/lucide` `Bowling`
  - `@soundor/icons/lucide` `BoxingGlove`
  - `@soundor/icons/lucide` `BracesSigma`
  - `@soundor/icons/lucide` `ChevronsDownUpOffset`
  - `@soundor/icons/lucide` `ChevronsRightLeftOffset`
  - `@soundor/icons/lucide` `CircleSpeedLines`
  - `@soundor/icons/lucide` `Columns2PlusLeft`
  - `@soundor/icons/lucide` `Columns2PlusRight`
  - `@soundor/icons/lucide` `Elevator`
  - `@soundor/icons/lucide` `FileTextSparkles`
  - `@soundor/icons/lucide` `Football`
  - `@soundor/icons/lucide` `FootballHelmet`
  - `@soundor/icons/lucide` `GlobeClock`
  - `@soundor/icons/lucide` `GolfBall`
  - `@soundor/icons/lucide` `GraphPath`
  - `@soundor/icons/lucide` `Hole`
  - `@soundor/icons/lucide` `IceSkate`
  - `@soundor/icons/lucide` `ImageSparkles`
  - `@soundor/icons/lucide` `ListXCorner`
  - `@soundor/icons/lucide` `MailSend`
  - `@soundor/icons/lucide` `PackageArrowBendUpLeft`
  - `@soundor/icons/lucide` `PlaneOff`
  - `@soundor/icons/lucide` `RectangleHorizontalPlay`
  - `@soundor/icons/lucide` `RectangleHorizontalPlus`
  - `@soundor/icons/lucide` `Rows2PlusBottom`
  - `@soundor/icons/lucide` `Rows2PlusTop`
  - `@soundor/icons/lucide` `Screwdriver`
  - `@soundor/icons/lucide` `Shuttlecock`
  - `@soundor/icons/lucide` `SquarePlusCorner`
  - `@soundor/icons/lucide` `SquareTextAlignBottomCenter`
  - `@soundor/icons/lucide` `SquareTextAlignBottomLeft`
  - and 32 more

## 0.3.0

### Minor Changes

- f63b04c: Require `@soundor/react` 0.21 when used in a Soundor plugin. The peer range was `^0.19.0`, which excludes 0.20 and 0.21.

## 0.2.0

### Minor Changes

- 331d01a: Update the icons from their upstream sources.

  7 icon(s) added:

  - `@soundor/icons/lucide` `BoxDashed`
  - `@soundor/icons/lucide` `ChocolateBar`
  - `@soundor/icons/lucide` `DiagramSankey`
  - `@soundor/icons/lucide` `FolderNetwork`
  - `@soundor/icons/lucide` `FolderPlusCorner`
  - `@soundor/icons/lucide` `RectangleLandscapePlay`
  - `@soundor/icons/lucide` `UserRoundClock`

### Patch Changes

- acec175: Each subpath's modules now have their collection's license beside them, as `generated/<subpath>/LICENSE`. A tool that takes a file's license from the nearest license file, as Soundor's builds do for the third-party notices they ship, now gives the icons Lucide's, Tabler's, Phosphor's, Heroicons' or Material Symbols' license instead of the package's MIT.

## 0.1.0

### Minor Changes

- c0f9d9d: Release Lucide, Tabler, Phosphor, Heroicons and Material Symbols as React components for Soundor plugins and the browser, one subpath per collection and style. The `soundor` export condition selects native SVG from `@soundor/react/svg` in Soundor builds; every other environment gets React DOM `<svg>`. The upstream licenses are in `licenses/`.
