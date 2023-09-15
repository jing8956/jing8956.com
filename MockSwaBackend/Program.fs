open Microsoft.AspNetCore.Builder
open System

let args = System.Environment.GetCommandLineArgs()
let builder = WebApplication.CreateBuilder(args)

let app = builder.Build()

app.MapGet("/.auth/me", new Func<_>(
    fun () -> struct {|
        clientPrincipal = struct {|
            identityProvider = "aad"
            userId = "2404a3825302418b88111eda9a912b28"
            userDetails = "jing8956@outlook.com"
            userRoles = [| "administrator"; "anonymous"; "authenticated" |]
        |}
    |})) |> ignore

app.Run()
// namespace MockSwaBackend
// #nowarn "20"
// open System
// open System.Collections.Generic
// open System.IO
// open System.Linq
// open System.Threading.Tasks
// open Microsoft.AspNetCore
// open Microsoft.AspNetCore.Builder
// open Microsoft.AspNetCore.Hosting
// open Microsoft.AspNetCore.HttpsPolicy
// open Microsoft.Extensions.Configuration
// open Microsoft.Extensions.DependencyInjection
// open Microsoft.Extensions.Hosting
// open Microsoft.Extensions.Logging
// 
// module Program =
//     let exitCode = 0
// 
//     [<EntryPoint>]
//     let main args =
// 
//         let builder = WebApplication.CreateBuilder(args)
// 
//         builder.Services.AddControllers()
// 
//         let app = builder.Build()
// 
//         app.UseHttpsRedirection()
// 
//         app.UseAuthorization()
//         app.MapControllers()
// 
//         app.Run()
// 
//         exitCode
// 