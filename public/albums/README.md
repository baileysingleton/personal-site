# Static image albums

Put each album in its own folder under `public/albums/`. The **folder name** is used as the **album title** in the gallery.

## Structure

```
public/albums/
├── README.md          (this file)
├── Album Name One/    ← folder name = "Album Name One"
│   ├── image1.jpg
│   ├── image2.jpg
│   └── ...
├── Summer 2024/
│   └── ...
└── Favorites/
    └── ...
```

- **Path:** `public/albums/<folder-name>/`
- **Album title:** the folder name (e.g. `Summer 2024` → "Summer 2024")
- **Images:** any image files (e.g. `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`) inside that folder

Use descriptive folder names; they will be shown as-is in the gallery.
