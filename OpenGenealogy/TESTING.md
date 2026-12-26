# Testing

## Automated tests

Run npm test with Node.js 20+. The tests cover the fictional dataset, custom trees, invalid/cyclic relationships, duplicated ancestors, deletion, JSON round-trip, basic GEDCOM round-trip, GEDCOM multiline fields, privacy-filtered export, unsafe URLs and invalid input.

## Browser verification checklist

Open the standalone build and verify:

- First load displays the fictional sample; people list, details and tree are interactive.
- Search and sort people; selecting a person updates their profile.
- Tree, Circle, Unique, Ancestors, Descendants and generation controls update the canvas.
- Drag, zoom, Fit and keyboard navigation work.
- Create a blank tree, add two people, save a relationship, view parents and children, edit a source and an event.
- A duplicate parent relationship and an ancestry cycle are rejected.
- JSON export → import preserves the tree. GEDCOM export → import preserves the supported fields, not every custom field.
- Reload to verify local persistence. Test with storage disabled to verify warnings.
- Make a privacy-filtered export from a fictional dataset and inspect the resulting JSON.
- Verify mobile layout and screen-reader labels.

The first version has automated data-model tests but does not yet include automated end-to-end browser tests.
