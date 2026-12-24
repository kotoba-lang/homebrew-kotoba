# homebrew-kotoba

Homebrew tap for [`kotoba`](https://github.com/kotoba-lang/kotoba) and
[`amu`](https://github.com/kotoba-lang/amu) (preview).

## Install Amu (preview `v0.1.0-preview.1`)

On Homebrew 7 (auto-trusts explicitly named formulae):

```bash
brew install kotoba-lang/kotoba/amu
```

On Homebrew 6:

```bash
brew tap kotoba-lang/kotoba
brew trust kotoba-lang/kotoba
brew install kotoba-lang/kotoba/amu
```

Supported: Apple Silicon macOS (arm64) and Linux x86_64. The preview is
**SHA-256 only, unsigned** (and not notarized on macOS).

## Install Kotoba

```bash
brew tap kotoba-lang/kotoba
brew trust kotoba-lang/kotoba
brew install kotoba
```

Homebrew 6 will not load a formula from a tap it has not been told to trust;
without the middle line the install stops with `Refusing to load formula …
from untrusted tap`. On Homebrew 7, `brew install kotoba-lang/kotoba/kotoba`
trusts the explicitly named formula automatically.

Then:

```bash
kotoba check --kind cli-contract --json     # validate the CLI/package/lock contract
kotoba did-derive <32-byte-hex-seed>        # → did:key:z…
```

See [kotoba-lang/kotoba](https://github.com/kotoba-lang/kotoba) for the
full README and current CLI command surface (versioned in
[`kotoba-lang/kotoba-lang`'s `lang/cli.edn`](https://github.com/kotoba-lang/kotoba-lang/blob/main/lang/cli.edn)).

The installed CLI is a native executable. Java, a JVM, Clojure, GraalVM, and
the macOS Command Line Tools are not runtime or installation dependencies.

## License

Apache-2.0 — see [LICENSE in the kotoba repo](https://github.com/kotoba-lang/kotoba/blob/main/LICENSE).
