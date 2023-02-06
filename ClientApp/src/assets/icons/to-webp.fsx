#r "nuget:SkiaSharp.NativeAssets.Win32"
#r "nuget:SkiaSharp"

open System.IO
open SkiaSharp

let files =
    DirectoryInfo(".").GetFiles()
    |> Seq.where (fun f -> f.Extension <> ".fsx")
    |> Seq.where (fun f -> f.Extension <> ".webp")
    |> Seq.where (fun f -> Path.ChangeExtension(f.FullName, "webp") |> File.Exists |> not)

for file in files do
    use codec = SKCodec.Create(file.FullName)
    if codec = null || codec.Info = SKImageInfo.Empty then () else
    use bitmap = SKBitmap.Decode(codec)
    use newFile = File.Create(Path.ChangeExtension(file.FullName, "webp"))
    bitmap.Encode(newFile, SKEncodedImageFormat.Webp, 75) |> ignore
    newFile.Flush()

files |> Seq.iter (fun f -> printfn "%s" f.Name)
