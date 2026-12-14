# Kana search keys

Turn a search prefix into candidate strings for a Japanese index. This small JavaScript helper handles romaji, hiragana and katakana. It can expand an incomplete syllable and suggest a long-vowel spelling. All conversions happen locally.

Open [demo.html](demo.html) in a modern browser with [japanese.js](japanese.js) beside it. Try `k` in Japanese mode, then switch to All. A single consonant expands in Japanese mode. All mode avoids that broad match.

## Use in a page

Load the file as a classic script. A later classic script can access the lexical binding `Japanese` directly.

```html
<script src="japanese.js"></script>
<script>
  const result = Japanese.keys("kyu", "all")
  if (result) {
    const [hiragana, katakana, latin] = result
    console.log(hiragana, katakana, latin)
  }
</script>
```

| Call | Expected result |
|---|---|
| `Japanese.hira("キュ")` | `"きゅ"` |
| `Japanese.keys("kyu", "all")` | `["きゅ", "キュ", "kyu"]` |
| `Japanese.keys("kaa", "ja")` | `["かあ", "カア\nカー", ""]` |
| `Japanese.keys("k", "all")` | `null` |

`keys(input, filter)` trims, normalizes and lowercases a string. Use `"ja"` for Japanese input or `"all"` to retain a successfully converted Latin query in the third field. The first two fields can each contain multiple candidates separated by newlines. A null result means the caller should skip this expansion. Empty input, reserved level codes N1–N5 and unsupported Latin sequences can all return null.

`hira(input)` applies compatibility normalization and folds the basic katakana range to hiragana. Kanji pass through without inferred readings. Long vowels and partial syllables are heuristics. An index still has to decide which keys match.

See the [release notes](RELEASE_NOTES.md) for the source boundary and limitations.

## License

The [MIT License](LICENSE) applies to original astroDict source code that the project owner has authority to license. Keep the copyright and permission notice with copies or substantial portions of that software.

Third-party code, dependencies, dictionary datasets, translations and other external materials remain under their respective terms. This release bundles no dictionary data or third-party package.
