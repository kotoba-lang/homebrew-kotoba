class Kotoba < Formula
  desc "Capability-safe Kotoba language compiler and CLI"
  homepage "https://github.com/kotoba-lang/kotoba"
  url "https://github.com/kotoba-lang/kotoba/archive/refs/tags/v0.7.3.tar.gz"
  sha256 "2ca97dd427754e0472c8efe02cd8f1c090811a3111bfa8afe6354bd497186a22"
  license "Apache-2.0"

  deprecate! date: "2026-12-29", because: "is replaced by amu, the new entry",
             replacement_formula: "kotoba-lang/kotoba/amu"

  on_linux do
    depends_on arch: :x86_64
  end

  resource "binary" do
    on_macos do
      on_arm do
        url "https://github.com/kotoba-lang/kotoba/releases/download/v0.7.3/kotoba-darwin-arm64.tar.gz"
        sha256 "5ba2cdf04278e603cc89d7e7e581879664a2adcadbc66d65ae62beaa91ab4cd4"
      end
      on_intel do
        url "https://github.com/kotoba-lang/kotoba/releases/download/v0.7.3/kotoba-darwin-amd64.tar.gz"
        sha256 "3fc5ffbb76458ae0c833500ca71e4bf8e0837d4a229ecc402882cf3596a63f1f"
      end
    end
    on_linux do
      url "https://github.com/kotoba-lang/kotoba/releases/download/v0.7.3/kotoba-linux-amd64.tar.gz"
      sha256 "6b14c81619cf019feed5ca8a295fb27db34883bbaca4a547e98a3db398e2e058"
    end
  end

  def install
    resource("binary").stage do
      bin.install "kotoba"
    end
  end

  test do
    output = shell_output("#{bin}/kotoba selfhost check --json")
    assert_match '"kotoba.cli\\/ok?":true', output
    assert_match '"kotoba.cli\\/code":"valid"', output

    (testpath/"web-string.kotoba").write <<~KOTOBA
      (ns homebrew.web-string (:export [greet byte-length]))
      (defn greet [name :string] :string
        (string-concat "こんにちは、" name))
      (defn byte-length [value :string] :i64
        (string-byte-length value))
    KOTOBA
    output = shell_output(
      "#{bin}/kotoba compile #{testpath}/web-string.kotoba " \
      "--target web -o #{testpath}/web-string.mjs --json",
    )
    assert_match '"kotoba.cli\\/code":"emitted"', output
    assert_match '"kotoba.artifact\\/value-profile":"typed-v1"', output
    assert_path_exists testpath/"web-string.mjs"
    generated = (testpath/"web-string.mjs").read
    assert_match "entry:null", generated
    assert_match "valueProfile:'typed-v1'", generated
    string_limits = "stringLimits:Object.freeze({literalBytes:4096," \
                    "moduleLiteralBytes:65536,valueBytes:65536})"
    assert_match string_limits, generated
    assert_match "こんにちは、", generated
    assert_match "Object.freeze({'greet':k$greet,'byte-length':k$byte$002dlength})", generated

    (testpath/"safe-window-name.kotoba").write <<~KOTOBA
      (ns homebrew.timing (:export [shot-hit]))
      (defn shot-hit [delta-present delta-ms window-ms]
        (if delta-present (if (<= delta-ms window-ms) 1 0) 0))
    KOTOBA
    output = shell_output(
      "#{bin}/kotoba compile #{testpath}/safe-window-name.kotoba " \
      "--target web -o #{testpath}/safe-window-name.mjs --json",
    )
    assert_match '"kotoba.cli\\/code":"emitted"', output
    assert_match "k$window$002dms", (testpath/"safe-window-name.mjs").read

    (testpath/"src/shared").mkpath
    (testpath/"src/shared/value.cljc").write <<~CLJC
      (ns shared.value "bounded bottle project documentation" (:export [answer]))
      (defn answer [] 42)
    CLJC
    (testpath/"main.cljc").write <<~CLJC
      (ns shared.app
        (:require [shared.value :as value])
        (:export [main]))
      (defn main [] (value/answer))
    CLJC
    output = shell_output(
      "#{bin}/kotoba compile #{testpath}/main.cljc " \
      "--source-path #{testpath}/src --unpinned --target web " \
      "--output #{testpath}/shared-app.mjs --json",
    )
    assert_match '"kotoba.cli\\/code":"emitted"', output
    assert_match '"kotoba.artifact\\/module-graph-digest"', output
    assert_path_exists testpath/"shared-app.mjs"

    (testpath/"text.kotoba").write <<~KOTOBA
      (ns homebrew.text (:export [greet]))
      (defn greet [name :string] :string
        (string-concat "こんにちは、" name))
    KOTOBA
    (testpath/"app.kotoba").write <<~KOTOBA
      (ns homebrew.app
        (:require [homebrew.text :as text])
        (:export [welcome]))
      (defn welcome [name :string] :string (text/greet name))
    KOTOBA
    (testpath/"kotoba-project.edn").write <<~EDN
      {:kotoba.project/root homebrew.app
       :kotoba.project/modules
       {homebrew.app "app.kotoba"
        homebrew.text "text.kotoba"}
       :kotoba.project/package-lock "kotoba.lock.edn"
       :kotoba.project/trust "kotoba.trust.edn"
       :kotoba.project/dependency-manifests
       {"kotoba-lang/json" "json.package.edn"}}
    EDN
    (testpath/"kotoba.lock.edn").write <<~EDN
      {:kotoba.lock/version 1
       :deps
       [{:dep/name "kotoba-lang/json"
         :dep/version "0.1.0"
         :dep/repo-rid "bafyreiarfykm5z7sphdaldk27xkdioykfxkyib7iyglqiteaszqlhoka5i"
         :dep/ref "refs/tags/v0.1.0"
         :dep/commit "0123456789abcdef0123456789abcdef01234567"
         :dep/tree-cid "bafyreiawokfmkzvlt3yhwb5qd6widilkuvriucz6kxlrwb2o5whnpkjek4"
         :dep/manifest-cid "bafyreielazp7f3frjhrgrbhyxffsq7hdkj7msbjqwficmlfftnv5oqf6da"
         :dep/signers ["did:key:z6MkhFT5VyDsLkruumQGkBb6sMWPGmB9ddsb6hc8AwaxyuQ4"]
         :dep/capabilities []}]}
    EDN
    (testpath/"kotoba.trust.edn").write <<~'EDN'
      {:declared-capabilities []
       :trusted-signers
       #{"did:key:z6MkhFT5VyDsLkruumQGkBb6sMWPGmB9ddsb6hc8AwaxyuQ4"}}
    EDN
    (testpath/"json.package.edn").write <<~EDN
      {:kotoba.package/name "kotoba-lang/json"
       :kotoba.package/version "0.1.0"
       :kotoba.package/repo-rid "bafyreiarfykm5z7sphdaldk27xkdioykfxkyib7iyglqiteaszqlhoka5i"
       :kotoba.package/source
       {:git-commit "0123456789abcdef0123456789abcdef01234567"
        :tree-cid "bafyreiawokfmkzvlt3yhwb5qd6widilkuvriucz6kxlrwb2o5whnpkjek4"
        :manifest-cid "bafyreielazp7f3frjhrgrbhyxffsq7hdkj7msbjqwficmlfftnv5oqf6da"}
       :kotoba.package/build
       {:deterministic true
        :profile-version 1
        :component-cid "bafyreie5o2doj4tyfq23nc3eqowgdyjlf77g3c4jzl3rbx6tznasoubiw4"}
       :kotoba.package/capabilities [:graph-read]
       :kotoba.package/dependencies []
       :kotoba.package/signatures
       [{:did "did:key:z6MkhFT5VyDsLkruumQGkBb6sMWPGmB9ddsb6hc8AwaxyuQ4"
         :alg :ed25519
         :sig "SKXsX4fGGot2GJmwBYT4xnvYD+G7gdfLBM8wceMZz0JVN7DhdRWyQhR7oYoF+BOIymecQINcLzdBpnjfEI3eCA=="}]}
    EDN
    output = shell_output(
      "#{bin}/kotoba compile --project #{testpath}/kotoba-project.edn " \
      "--target web -o #{testpath}/app.mjs --json",
    )
    assert_match '"kotoba.cli\\/code":"emitted"', output
    assert_match '"kotoba.artifact\\/module-graph-digest"', output
    assert_match '"homebrew.app"', output
    assert_match '"homebrew.text"', output
    project_generated = (testpath/"app.mjs").read
    assert_match "Object.freeze({'welcome':k$welcome})", project_generated
    assert_match "moduleGraphDigest:", project_generated
    assert_match "moduleSourceDigests:Object.freeze", project_generated
    assert_match "packageLockDigest:", project_generated
    assert_match "trustPolicyDigest:", project_generated
    assert_match "packageReceiptDigest:", project_generated

    (testpath/"typed/fixture").mkpath
    (testpath/"typed/fixture/coverage.kotoba").write <<~KOTOBA
      (ns fixture.coverage
        (:export [ready? make-report none-report choose-report covered-count map-score]))
      (def label-map-type [:map :keyword :string])
      (defn ready? [covered [:set :keyword]] :bool
        (typed-set-contains [:set :keyword] covered :ready))
      (defn none-report []
        [:option [:record :fixture/report
                  [[:label :string] [:covered [:set :keyword]]]]]
        (option-none-of
          [:option [:record :fixture/report
                    [[:label :string] [:covered [:set :keyword]]]]]))
      (defn make-report []
        [:record :fixture/report [[:label :string] [:covered [:set :keyword]]]]
        (record
          [:record :fixture/report [[:label :string] [:covered [:set :keyword]]]]
          "qualified" (typed-set [:set :keyword] :ready :reviewed)))
      (defn choose-report
        [left [:option [:record :fixture/report
                        [[:label :string] [:covered [:set :keyword]]]]]
         right [:option [:record :fixture/report
                         [[:label :string] [:covered [:set :keyword]]]]]]
        [:option [:record :fixture/report
                  [[:label :string] [:covered [:set :keyword]]]]]
        (match-option left
          [:option [:record :fixture/report
                    [[:label :string] [:covered [:set :keyword]]]]]
          (none right)
          (some left-report
            (match-option right
              [:option [:record :fixture/report
                        [[:label :string] [:covered [:set :keyword]]]]]
              (none left)
              (some right-report right)))))
      (defn covered-count
        [report [:record :fixture/report
                 [[:label :string] [:covered [:set :keyword]]]]]
        :i64
        (typed-set-count [:set :keyword]
          (record-get
            [:record :fixture/report [[:label :string] [:covered [:set :keyword]]]]
            report :covered)))
      (defn map-score [] :i64
        (let [labels (typed-map-assoc label-map-type
                       (typed-map-assoc label-map-type
                         (typed-map-new label-map-type) :ready "yes")
                       :reviewed "yes")
              first-entry (option-value-of
                            [:option [:vector [:keyword :string]]]
                            (typed-map-entry-at label-map-type labels 0)
                            (hetero-vector [:vector [:keyword :string]] :missing "no"))]
          (if (= (typed-map-count label-map-type labels) 2)
            (if (typed-map-contains label-map-type labels :ready)
              (if (string=?
                    (option-value-of [:option :string]
                      (typed-map-get label-map-type labels :reviewed) "no")
                    "yes")
                (if (= (hetero-vector-count
                         [:vector [:keyword :string]] first-entry) 2)
                  2
                  0)
                0)
              0)
            0)))
    KOTOBA
    (testpath/"typed/fixture/app.kotoba").write <<~KOTOBA
      (ns fixture.app
        (:require [fixture.coverage :as coverage])
        (:export [main]))
      (defn main [] :i64
        (let [covered (typed-set [:set :keyword] :ready :reviewed)]
          (if (coverage/ready? covered)
            (if (string=? "Kotoba" "Kotoba")
              (+ 38
                (coverage/map-score)
                (coverage/covered-count
                  (option-value-of
                    [:option [:record :fixture/report
                              [[:label :string] [:covered [:set :keyword]]]]]
                    (coverage/choose-report
                      (coverage/none-report)
                      (option-some-of
                        [:option [:record :fixture/report
                                  [[:label :string] [:covered [:set :keyword]]]]]
                        (coverage/make-report)))
                    (coverage/make-report))))
              1)
            0)))
    KOTOBA
    web = shell_output(
      "#{bin}/kotoba compile #{testpath}/typed/fixture/app.kotoba " \
      "--source-path #{testpath}/typed --unpinned --target web " \
      "--output #{testpath}/typed-app.mjs --json",
    )
    assert_match '"kotoba.artifact\\/value-profile":"typed-v1"', web
    assert_match '"kotoba.artifact\\/module-graph-digest"', web
    wasm = shell_output(
      "#{bin}/kotoba compile #{testpath}/typed/fixture/app.kotoba " \
      "--source-path #{testpath}/typed --unpinned --target wasm " \
      "--output #{testpath}/typed-app.wasm --json",
    )
    assert_match '"value-profile":"typed-v1"', wasm
    assert_match '"value-abi":"externref-v1"', wasm
    assert_path_exists testpath/"typed-app.wasm"
  end
end
