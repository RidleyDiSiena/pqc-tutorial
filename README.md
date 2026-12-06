# PQC Wonderland

A post-quantum cryptography tutorial and classroom that runs entirely in the browser.

**Try it live: https://ridleydisiena.github.io/pqc-tutorial/**

- **The Tutorial:** eight scenes, each running a real algorithm: ML-KEM (FIPS 203), ML-DSA (FIPS 204), SLH-DSA (FIPS 205),
  Falcon (the FIPS 206 draft), HQC-KEM (the FIPS 207 to come), the X-Wing and QSF hybrids, KEM-based authentication, and the
  sizes of all of them side by side.
- **The Classroom:** thirteen lessons on the mathematics underneath (lattices, LWE, the NTT, the Fujisaki–Okamoto transform,
  rejection sampling, hash-based signatures, Merkle trees, Falcon's trapdoor, security levels, codes and HQC, and Q-day),
  in four depths, with animated demos and an exam.
- **The Reference:** a searchable, cross-linked glossary of every term the Tutorial and the Classroom use, and a card for
  each algorithm (FIPS 203 to 207, SP 800-208, X-Wing, FrodoKEM, Classic McEliece) explaining what it is, the mathematics
  under it, its sizes, and the official references. Any entry can be linked, for example `#glossary/lwe`.
- **Weaknesses:** a sortable, filterable index of the known attacks and published weaknesses on the post-quantum standards, RSA and
  elliptic curves, and the hashes (32 rows, plus 11 device attacks), each with a plain-English account, sources, and a realism check
  that turns a cost like 2^182 into time on a machine you pick, as plain words, years or ages of the universe. Any row can be
  linked, for example `#wk-index/a1`. The data is `vendor/weaknesses-data.js`.
- **Crypto 4 Kids:** the same ideas told for children, in eight short pages with a game each: a Caesar decoder wheel, the
  magic padlock (ML-KEM), the wobbly number game (LWE), the super stamp (ML-DSA), the fingerprint machine (hashes and
  SLH-DSA), the noisy message (HQC's error correction), two locks on one door (X-Wing hybrids), and a quiz that ends in a
  secret-agent badge. Finished games earn stickers. The padlock and the stamp run the real ML-KEM-768 and ML-DSA-44.

It is a static site: `index.html`, `credits.html` and `vendor/`. There is no server code, no build step and no analytics, and
the page loads nothing from any other site.

## Run it locally

Any static file server works; ES modules need http, not `file://`:

```sh
python3 -m http.server 8000
# then open http://127.0.0.1:8000/
```

## Credits

The standards, papers, software, fonts and story the page is built on are listed in [credits.html](credits.html).
Third-party licences are in [LICENSES/](LICENSES/): the noble libraries (MIT) and the four fonts (SIL OFL 1.1).

## Licence

- **Code** (the JavaScript, HTML and CSS): MIT, see [LICENSE](LICENSE).
- **Content** (the lesson and scene text, explanations, exam questions, demo narration and diagrams): Creative Commons
  Attribution 4.0 International, see [LICENSE-CONTENT](LICENSE-CONTENT). Credit "PQC Wonderland by Ridley DiSiena".
- **Third-party** software and fonts keep their own licences: the noble libraries in `vendor/pq.js` (MIT, Paul Miller) and
  the fonts in `vendor/fonts/` (SIL OFL 1.1), see [LICENSES/](LICENSES/).

## Not for real data

The toy schemes are for teaching, the page's own code (including its HQC) is not constant time, and nothing here should
protect real data.

Created by Ridley DiSiena.
