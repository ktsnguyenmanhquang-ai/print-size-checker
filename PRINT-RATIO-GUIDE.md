# Printable art sizes: one file per ratio or every frame size?

If you sell downloadable wall art, you usually do **not** need a separate master file for every frame size. You need a sufficiently large master for each **aspect-ratio family** you promise to buyers.

This is a practical geometry guide, not printer certification. Always check the print provider's pixel, bleed, colour and file-format requirements.

## 1. Group sizes by ratio

| Ratio family | Common sizes with the same shape |
| --- | --- |
| 2:3 | 4×6, 8×12, 12×18, 16×24, 20×30, 24×36 in |
| 3:4 | 6×8, 9×12, 12×16, 15×20, 18×24 in |
| 4:5 | 8×10, 12×15, 16×20, 20×25, 24×30 in |
| 11:14 | 11×14, 22×28 in |
| ISO A | A5, A4, A3, A2 and A1; the ideal shape is 1:√2, with small millimetre rounding in physical paper sizes |

A 6000×9000-pixel file is exactly 2:3. At 300 PPI its calculated size is 20×30 inches. The same file can be printed smaller within that ratio family, provided the buyer or printer uses an appropriate workflow. Saving a separate 4×6 master adds no new source detail.

## 2. Pixel dimensions matter more than changing a DPI label

Required pixels = physical inches × target PPI.

Examples at 300 PPI:

- 20×30 in → 6000×9000 px
- 16×20 in → 4800×6000 px
- 12×16 in → 3600×4800 px
- 11×14 in → 3300×4200 px

Changing metadata from 72 PPI to 300 PPI does not invent pixels or restore missing detail. Enlargement may interpolate more pixels, but it is not the same as recovering real source detail.

## 3. Crop-to-fill and fit-with-border solve different problems

- **Crop-to-fill** uses the whole target frame but removes content at one pair of edges when the source ratio differs.
- **Fit-with-border** keeps the entire composition but adds empty space when ratios differ.

For a 6000×9000 portrait source (2:3), an ideal centred crop would remove approximately:

| Target ratio | Ideal retained pixels | Approx. area removed |
| --- | ---: | ---: |
| 2:3 | 6000×9000 | 0% |
| 3:4 | 6000×8000 | 11.11% |
| 4:5 | 6000×7500 | 16.67% |
| 11:14 | 6000×7636 | 15.15% |
| ISO A (1:√2) | 6000×8485 | 5.72% |

These are continuous-geometry estimates rounded for display. A real export must use whole pixels. The mathematically smallest crop is not automatically the best artistic crop; faces, signatures and focal points still need review.

## 4. A lean downloadable-art package

A practical package can contain:

1. One clearly named file for each ratio family you advertise.
2. A short size chart that maps each file to compatible frame sizes.
3. Pixel dimensions in the filename or accompanying guide.
4. A note explaining crop, border, source-resolution and colour-proof limits.
5. A licence that states what buyers may print and whether commercial use is allowed.

Do not promise that every printer will accept the same format or that every image will look sharp at every listed size. Proof important work and state the limits plainly.

## Free check before exporting

The [Print Size Checker repository](https://github.com/ktsnguyenmanhquang-ai/print-size-checker) includes a free, open-source calculator for print dimensions and ideal crop-area estimates. It does not upload or alter images.

LittleWorks Lab publishes this guide and also makes PrintPack Studio. The calculator and this guide are complete without a purchase. If you want to test the export workflow first, use the [limited free Starter Samples](https://quangmanh8.gumroad.com/l/littleworks-free-starter-samples?utm_source=github&utm_medium=guide&utm_campaign=ratio_family_guide). The [full PrintPack Studio product](https://quangmanh8.gumroad.com/l/printpack-studio?utm_source=github&utm_medium=guide&utm_campaign=ratio_family_guide) is a separate paid download.

## Verification notes

The worked examples use deterministic arithmetic. Crop percentages compare the largest centred rectangle of each target ratio against the original pixel area. They do not assess image sharpness, printer behaviour or composition quality.
