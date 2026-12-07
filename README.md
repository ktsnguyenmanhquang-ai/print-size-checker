# Print Size Checker

A free, open-source educational calculator for image pixel dimensions, PPI-based print sizes and ideal crop-area estimates for common frame ratios. It works locally in a desktop or mobile browser. No account, image upload, paid API, tracking or third-party runtime library is needed.

## Practical guide

- [Printable art sizes: one file per ratio or every frame size?](PRINT-RATIO-GUIDE.md) — ratio families, pixel examples, crop loss and a lean downloadable-art package.

## Use

[Open the free Print Size Checker in your browser](https://ktsnguyenmanhquang-ai.github.io/print-size-checker/).

Or download the files, keep them together and open `index.html` in a browser. Enter the actual image width and height in pixels, choose 150, 240 or 300 PPI, and choose inches or centimetres. Swap orientation or reset the example with the buttons.

Example: 6000 × 9000 pixels at 300 PPI is 20 × 30 inches, or 50.8 × 76.2 cm. A 4:5 crop of this portrait image preserves 6000 × 7500 ideal pixels and removes about 16.67% of its area.

The calculator compares 2:3, 3:4, 4:5, 11:14 and ideal ISO A (1:√2) proportions. It preserves orientation and calculates the largest crop rectangle at each ratio. It does not change any image. The highlighted ratio is the one that removes the least area among those five, not a recommendation about artistic composition.

## Limits

- Pixel dimensions must be whole numbers from 1 to 100,000. The UI offers 150, 240 and 300 PPI. Those are working examples, not a guarantee that a particular printer or viewing distance requires one of them.
- Estimates use continuous proportional geometry. Actual exported pixels and physical A-series paper sizes involve rounding.
- Source sharpness, resampling, compression, colour management, paper and printing are outside this calculator's scope. Check your print provider's requirements and review the composition.
- No cropping, resizing, upscaling, image export, printer certification or file-license check is included.

## Optional related workflow

LittleWorks Lab also publishes PrintPack Studio, a separate paid local-browser tool for preparing actual artwork exports. This calculator is independent and completely usable without that purchase.

- [Try the instant 800 px browser sample](https://ktsnguyenmanhquang-ai.github.io/print-size-checker/printpack-sample/) — one image, 2:3, crop or fit; a separate preview with no account or ZIP extraction needed.
- [Try the limited free Starter Samples](https://quangmanh8.gumroad.com/l/littleworks-free-starter-samples?utm_source=github&utm_medium=readme&utm_campaign=print_size_checker)
- [PrintPack Studio product details and limits](https://quangmanh8.gumroad.com/l/printpack-studio?utm_source=github&utm_medium=readme&utm_campaign=print_size_checker)

The root files contain the free educational calculator, not the paid exporter. The separate `printpack-sample/` folder contains a limited image-export preview under its own free sample license; no full paid edition is included. Development used AI assistance. The arithmetic is deterministic and does not call an AI service.

## Check the arithmetic

With Node.js installed, run `node test.js`. No package installation is needed. The tests cover unit conversion, orientation symmetry, common-ratio crop geometry and invalid input. Browser interactions should also be checked after hosting.

## License

The educational calculator in the root is MIT — copyright 2026 Manh Quang / LittleWorks Lab. The separate `printpack-sample/` folder uses its supplied [free sample license](printpack-sample/LICENSE.txt), retained from the Starter Samples package; it is not covered by the root MIT grant.
