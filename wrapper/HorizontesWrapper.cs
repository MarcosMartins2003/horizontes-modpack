// Wrapper do Technic para o Horizontes (settings.json: wrapperCommand).
// O Technic chama: HorizontesWrapper.exe <java.exe> <argumentos...> dentro da pasta do pack.
// 1. Se a pasta tiver INSTALAR-RESTRITOS.ps1, roda e espera (repõe arquivos restritos e configurações).
// 2. Abre o Java com a linha de comando original, sem passar pelo cmd.exe (limite de 8191 caracteres).
using System;
using System.Diagnostics;
using System.IO;

static class HorizontesWrapper
{
    static int Main()
    {
        string resto = SemPrimeiroToken(Environment.CommandLine);
        string java = PrimeiroToken(resto);
        string argumentos = SemPrimeiroToken(resto);
        string pasta = Directory.GetCurrentDirectory();

        string script = Path.Combine(pasta, "INSTALAR-RESTRITOS.ps1");
        if (File.Exists(script))
        {
            try
            {
                var ps = new ProcessStartInfo("powershell.exe",
                    "-NoProfile -ExecutionPolicy Bypass -File \"" + script + "\"");
                ps.UseShellExecute = false;
                ps.CreateNoWindow = true;
                ps.RedirectStandardOutput = true;
                ps.RedirectStandardError = true;
                ps.WorkingDirectory = pasta;
                using (var p = Process.Start(ps))
                {
                    string saida = p.StandardOutput.ReadToEnd();
                    string erro = p.StandardError.ReadToEnd();
                    p.WaitForExit();
                    File.WriteAllText(Path.Combine(pasta, "logs-instalador.txt"),
                        saida + (erro.Length > 0 ? "\r\nERRO:\r\n" + erro : ""));
                }
            }
            catch (Exception e)
            {
                // Falha no instalador não impede o jogo de abrir; fica registrada.
                File.WriteAllText(Path.Combine(pasta, "logs-instalador.txt"), "ERRO: " + e);
            }
        }

        var jogo = new ProcessStartInfo(java.Trim('"'), argumentos);
        jogo.UseShellExecute = false; // herda stdout/stderr: o console do Technic continua recebendo o log
        jogo.WorkingDirectory = pasta;
        using (var p = Process.Start(jogo))
        {
            p.WaitForExit();
            return p.ExitCode;
        }
    }

    // Primeiro token de uma linha de comando do Windows (com ou sem aspas).
    static string PrimeiroToken(string linha)
    {
        linha = linha.TrimStart();
        if (linha.StartsWith("\""))
        {
            int fim = linha.IndexOf('"', 1);
            return fim < 0 ? linha : linha.Substring(0, fim + 1);
        }
        int espaco = linha.IndexOf(' ');
        return espaco < 0 ? linha : linha.Substring(0, espaco);
    }

    static string SemPrimeiroToken(string linha)
    {
        linha = linha.TrimStart();
        return linha.Substring(PrimeiroToken(linha).Length).TrimStart();
    }
}
