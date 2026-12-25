class Amu < Formula
  desc "Native compiler for Kotoba's Lisp machine in development (preview)"
  homepage "https://github.com/kotoba-lang/amu"
  version "0.1.0-preview.4"
  license "Apache-2.0"

  if OS.mac?
    url "https://github.com/kotoba-lang/amu/releases/download/v0.1.0-preview.4/amu-v0.1.0-preview.4-aarch64-macos.tar.gz"
    sha256 "9ec4218b4b35c153b8e67c09f4865f6f8213e9c4cc9635c60d2a1a7818fa4009"
    depends_on arch: :arm64
  elsif OS.linux?
    url "https://github.com/kotoba-lang/amu/releases/download/v0.1.0-preview.4/amu-v0.1.0-preview.4-x86_64-linux.tar.gz"
    sha256 "7efebdb8e13d6463d8084341a96b55b95fa3bfc52739b10251754cd5c8d85f57"
    depends_on arch: :x86_64
  end

  def install
    if OS.mac?
      # amu verifies SHA-256 of amu-full-root.macho and kotoba-packager-root.macho
      # located alongside the resolved executable.
      libexec.install "amu", "amu-full-root.macho", "kotoba-packager-root.macho"
      bin.install_symlink libexec/"amu" => "amu"
    else
      bin.install "amu"
    end
    pkgshare.install "examples"
  end

  def caveats
    if OS.mac?
      <<~EOS
        Preview release (SHA-256 only, unsigned, not notarized).
        Run `amu run #{pkgshare}/examples/hello.kotoba` to print 42.
        Requires `/usr/bin/codesign` for ad-hoc signing of compiled executables.
      EOS
    else
      <<~EOS
        Preview release (SHA-256 only, unsigned).
        Run `amu run #{pkgshare}/examples/hello.kotoba` to print 42.
      EOS
    end
  end

  test do
    (testpath/"hello.kotoba").write <<~KOTOBA
      (ns hello (:export [main]))
      (defn main [] :i64 (+ 40 2))
    KOTOBA

    assert_match "amu v0.1.0-preview.4 ", shell_output("#{bin}/amu --version")
    assert_equal "ok\n", shell_output("#{bin}/amu check #{testpath}/hello.kotoba")
    shell_output("#{bin}/amu compile #{testpath}/hello.kotoba -o #{testpath}/hello")
    assert_equal "42\n", shell_output("#{bin}/amu run #{testpath}/hello.kotoba")
    assert_equal "42\n", shell_output("#{testpath}/hello")
  end
end
