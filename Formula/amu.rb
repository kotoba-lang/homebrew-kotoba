class Amu < Formula
  desc "Native compiler for Kotoba's Lisp machine in development (preview)"
  homepage "https://github.com/kotoba-lang/amu"
  version "0.1.0-preview.1"
  license "Apache-2.0"

  if OS.mac?
    url "https://github.com/kotoba-lang/amu/releases/download/v0.1.0-preview.1/amu-v0.1.0-preview.1-aarch64-macos.tar.gz"
    sha256 "cdc267c9ccd1ad96acd057b7c580ff5e315c10dd4d50ba98e46a288fbffedc17"
    depends_on arch: :arm64
  elsif OS.linux?
    url "https://github.com/kotoba-lang/amu/releases/download/v0.1.0-preview.1/amu-v0.1.0-preview.1-x86_64-linux.tar.gz"
    sha256 "a9e1d40d78c9e544ba02d9b913cd5056588740bd5d70ed382fa5aceeac81c86c"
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
        Linux x86_64 requires a capability-scoped directory:
          WORK="$(pwd)"
          KEXE_ALLOW=35,37,38,39 KEXE_CAP_RESOURCES_35="$WORK" KEXE_STACK_BYTES=8388608 \\
            amu compile "$WORK/hello.kotoba" --output "$WORK/hello" --format static
      EOS
    end
  end

  test do
    (testpath/"hello.kotoba").write <<~KOTOBA
      (ns hello (:export [main]))
      (defn main [] :i64 (+ 40 2))
    KOTOBA

    if OS.mac?
      assert_equal "ok\n", shell_output("#{bin}/amu check #{testpath}/hello.kotoba")
      shell_output("#{bin}/amu compile #{testpath}/hello.kotoba -o #{testpath}/hello")
      assert_equal "42\n", shell_output("#{bin}/amu run #{testpath}/hello.kotoba")
      assert_equal "42\n", shell_output("#{testpath}/hello")
    else
      env = {
        "KEXE_ALLOW"            => "35,37,38,39",
        "KEXE_CAP_RESOURCES_35" => testpath.to_s,
        "KEXE_STACK_BYTES"      => "8388608",
      }
      out = Utils.safe_popen_read(env, bin/"amu", "check", testpath/"hello.kotoba")
      assert_equal "ok\n", out
      Utils.safe_popen_read(env, bin/"amu", "compile", testpath/"hello.kotoba",
                            "--output", testpath/"hello", "--format", "static")
      chmod 0755, testpath/"hello"
      run_env = {
        "KEXE_ALLOW"             => "-",
        "KEXE_FUEL"              => "1000000",
        "KEXE_STRUCTURED_REPORT" => "1",
      }
      assert_match ":result 42", Utils.safe_popen_read(run_env, testpath/"hello")
    end
  end
end
