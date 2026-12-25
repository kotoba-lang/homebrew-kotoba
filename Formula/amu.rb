class Amu < Formula
  desc "Native compiler for Kotoba's Lisp machine in development (preview)"
  homepage "https://github.com/kotoba-lang/amu"
  version "0.1.0-preview.3"
  license "Apache-2.0"

  if OS.mac?
    url "https://github.com/kotoba-lang/amu/releases/download/v0.1.0-preview.3/amu-v0.1.0-preview.3-aarch64-macos.tar.gz"
    sha256 "0bc44e3295a5a4476a6e4ad8cfdb6031ea26640aa727a72c4741d40951b45bd6"
    depends_on arch: :arm64
  elsif OS.linux?
    url "https://github.com/kotoba-lang/amu/releases/download/v0.1.0-preview.3/amu-v0.1.0-preview.3-x86_64-linux.tar.gz"
    sha256 "908cc733c208ddec6daab0e663f1855f259d61acf90bfa0ea83e28a8539ee5c5"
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

    assert_match "amu v0.1.0-preview.3 ", shell_output("#{bin}/amu --version")
    assert_equal "ok\n", shell_output("#{bin}/amu check #{testpath}/hello.kotoba")
    shell_output("#{bin}/amu compile #{testpath}/hello.kotoba -o #{testpath}/hello")
    assert_equal "42\n", shell_output("#{bin}/amu run #{testpath}/hello.kotoba")
    assert_equal "42\n", shell_output("#{testpath}/hello")
  end
end
