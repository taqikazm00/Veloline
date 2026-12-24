// Tile map of the U.S.: one row per line, two characters per tile.
export const mapRows = [
  'AK..................ME',
  '..........WI......VTNH',
  'WAIDMTNDMNILMI..NYMA..',
  'ORNVWYSDIAINOHPANJCTRI',
  'CAUTCONEMOKYWVVAMDDE..',
  '..AZNMKSARTNNCSCDC....',
  '......OKLAMSALGA......',
  'HI....TX........FL....',
].map((row) => row.match(/../g)!)
