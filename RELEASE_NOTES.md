# Experimental source preview

This preview contains the kana search helper shared by two dictionary readers and a small browser example. It has no package installation step, network service, dictionary database or bundled third-party library.

The helper exposes `Japanese.keys` and `Japanese.hira` through a classic script. It requires Unicode property escapes, string normalization and a modern JavaScript engine. It does not export an ES module or infer pronunciation from a word list.

The demo displays candidate strings only. It does not evaluate dictionary matches, rank candidates or persist a search history. Partial input can produce more than one candidate. The conversion table covers a limited set of spellings.

This preview excludes the readers, native bridges, recovery system, data pipeline and all dictionary content. No application build, device qualification or production readiness is claimed.

## Licensing

Original astroDict source code within the project owner's licensing authority is released under the [MIT License](LICENSE). The existing copyright and permission notice is preserved in full. The grant does not extend to external dependencies, datasets, translations or other third-party materials. No separate third-party notice was identified for the included browser example or its use of built-in JavaScript APIs.
