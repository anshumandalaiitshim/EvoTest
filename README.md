# EvoTest
Problem statement 4. Adversarial Test Design and Offline Solution Validation Framework 

Our solution: EvoTest searches for inputs that make a faulty algorithm disagree with a reference implementation. It shrinks the first failing input so a reviewer can explain the mistake and add a regression test.


I Request Everyone to download the Zip File , extract it then click on Index.html to run the project
 
**Offline localhost** — Run `py start.py` on Windows or `python3 start.py` on macOS/Linux from this folder. Python 3.8+ opens the app at http://127.0.0.1:8000/ or prints an available port if busy. Press Ctrl+C to stop. No downloads or online services are required. Without Python, open index.html directly.

**Offline evolutionary test generation for competitive programming problem setters**

HOLOCRON 2026 · PS4 · [Creators](AUTHORS.md) · [Apache 2.0](LICENSE)

Anshuman Dalai · Aditya Ghosh · Soumyajyoti Das

EvoTest searches for inputs that make a faulty algorithm disagree with a reference implementation. It shrinks the first failing input so a reviewer can explain the mistake and add a regression test.

## Try it in one minute
1. Extract the repository and open **index.html** in a modern browser. No sign-in, activation, installation or internet connection is required.
2. Select **Maximum subarray · seed 1**. Click **Replay dataset run**.
3. Expand **Empty subarray**. The input [-78] requires -78 because a nonempty range is mandatory. The faulty implementation returns 0.
4. Click **Export JSON** for the active run, or **Cases CSV** for the entire synthetic benchmark.

[Why EvoTest](docs/Why-EvoTest.pdf) · [Quick user guide](docs/User-Guide.pdf) · [Full manual](docs/User-Manual.pdf) · [Judge demo](docs/DEMO.md) · [GitHub setup](docs/GITHUB.md)

## How it works
The engine compares candidate and reference outputs, selects parents from the top third, crosses over arrays and mutates values. Two elite inputs survive each generation. A greedy deletion pass reduces each counterexample while preserving the disagreement.

| Benchmark | Recorded result |
| --- | ---: |
| Suites / faulty implementations | 15 / 66 |
| Seeds per suite / runs | 8 / 120 |
| Evaluations including repeats | 236,160 |
| Candidate and seed pairs detected initially | 329 / 528 |
| Pairs detected by generation 40 | 528 / 528 |

The benchmark measures deliberately introduced errors in built-in implementations. It cannot establish correctness for arbitrary code. Snippet matching suggests suites using local patterns. Pasted code is never executed. Inputs are arrays of up to 48 integers.

## Development
Open index.html directly or run python3 -m http.server 8000 --bind 127.0.0.1 and visit http://127.0.0.1:8000. Run node verify.cjs with Node.js 22 to compare all histories and counterexamples with the recorded dataset. See [data provenance](EvoTest-data/README.md) for regeneration.

| File | Purpose |
| --- | --- |
| index.html, app.js | Dashboard, controls, charts and reports |
| core.js, library.js | Genetic search, suites and pattern matching |
| benchmark.js | Offline copy of saved run histories |
| EvoTest-data/ | CSV records, JSON catalog, saved runs and replay scripts |

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Release notes](CHANGELOG.md) · [NOTICE](NOTICE)

Copyright 2026 Anshuman Dalai, Aditya Ghosh and Soumyajyoti Das. Licensed under the Apache License, Version 2.0. See LICENSE for terms and warranty limitations.
