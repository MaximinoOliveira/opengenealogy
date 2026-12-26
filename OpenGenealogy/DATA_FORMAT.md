# OpenGenealogy JSON v1

The application accepts UTF-8 JSON with this shape:

    {
      "schemaVersion": 1,
      "title": "Fictional example",
      "rootId": "p1",
      "people": [
        {
          "id": "p1",
          "name": "Example Person",
          "sex": "U",
          "birth": "1900",
          "birthPlace": "Example City",
          "baptism": "",
          "baptismPlace": "",
          "death": "1980",
          "deathPlace": "",
          "occupation": "",
          "residence": "",
          "notes": "",
          "certainty": "unknown",
          "living": false,
          "sources": [
            {"title": "Fictional register", "url": "", "reference": "Example 1", "notes": ""}
          ],
          "events": [
            {"type": "Marriage", "date": "1925", "place": "", "notes": ""}
          ]
        }
      ],
      "relations": []
    }

- IDs are unique strings. New people receive generated identifiers.
- sex is M, F, X or U.
- certainty is documented, family, hypothesis or unknown.
- dates are strings, including approximate dates, and are not assumed to be ISO dates.
- relations contains objects with type (parent or partner), from, to, optional date, place, notes and certainty.
- For parent links, from is the parent and to is the child. Partner links are undirected.
- Unresolved/self links and duplicates are dropped with import warnings; cycles and duplicated person IDs are rejected.
- Only HTTP/HTTPS source URLs are retained.
- Missing optional fields are normalized to defaults. Unknown fields are not preserved.
