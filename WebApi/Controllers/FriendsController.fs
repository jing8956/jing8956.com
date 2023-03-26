namespace WebApi.Controllers

open System
open System.Data
open System.Linq
open System.Threading.Tasks
open Microsoft.AspNetCore.Mvc
open Microsoft.Data.SqlClient
open Microsoft.EntityFrameworkCore
open Microsoft.Extensions.Logging
open WebApi.Data
open Microsoft.AspNetCore.Authorization
open Microsoft.Identity.Web.Resource

// [<ApiController>]
// [<Route("api/friends", Name = "friends")>]
type BlobController(db: ApplicationDbContext, logger: ILogger<BlobController>) =
    inherit ControllerBase()

    [<HttpGet>]
    member this.Get() =
        task {
            let name = this.ControllerContext.ActionDescriptor.AttributeRouteInfo.Name
            let! blob = db.Set<Blob>().AsNoTracking().Where(fun e -> e.Id = name).FirstOrDefaultAsync()
            if blob |> isNull then return this.NoContent() :> IActionResult else
            return this.File(blob.Data, blob.ContentType)
        }

    [<HttpPut>]
    [<Authorize>]
    [<RequiredScope("api://api.jing8956.com/ReadWrite.All")>]
    [<RequestSizeLimit(2147483647L)>]
    member this.Put() =
        task {
            let name = this.ControllerContext.ActionDescriptor.AttributeRouteInfo.Name
            let contentType = this.Request.ContentType
            let data = this.Request.Body

            let conn = db.Database.GetDbConnection()
            if conn.State <> ConnectionState.Open then do! conn.OpenAsync()
            let comm = conn.CreateCommand()
            comm.CommandText <- """MERGE INTO [Blob] AS [tgt]
USING (VALUES (@Id, @ContentType, @Data)) AS [src] ([NewId], [NewContentType], [NewData])
ON [tgt].[Id] = [src].[NewId]
WHEN MATCHED THEN
UPDATE SET [ContentType] = [src].[NewContentType], [Data] = [src].[NewData]
WHEN NOT MATCHED BY TARGET THEN
INSERT ([Id], [ContentType], [Data]) VALUES ([NewId], [NewContentType], [NewData]);"""
            comm.Parameters.Add(new SqlParameter("@Id", SqlDbType.VarChar, 50, Value = name)) |> ignore
            comm.Parameters.Add(new SqlParameter("@ContentType", SqlDbType.VarChar, 50, Value = contentType)) |> ignore
            comm.Parameters.Add(new SqlParameter("@Data", SqlDbType.VarBinary, -1, Value = data)) |> ignore

            do! comm.ExecuteNonQueryAsync() :> Task

            return this.NoContent()
        }

[<ApiController>]
[<Route("api/friends")>]
type FriendsController (logger: ILogger<FriendsController>) =
    inherit ControllerBase()

    [<HttpGet>]
    member this.Get() =
        this.Content("""[
        {
            "id": "Sliamb",
            "avatar": "/assets/friends/kissshot.webp",
            "websiteUrl": "https://blog.03k.org",
            "websiteTitle": "零散坑",
            "summary": "为无数的 Windows 与 Office +15,552,000s 的大魔法师"
        },
        {
            "id": "笑靥如花",
            "avatar": "/assets/friends/xyrh.webp",
            "websiteUrl": "https://www.lovewx.club",
            "websiteTitle": "笑靥如花の乐园",
            "summary": "纸片佳丽三千人，三千妻子在一身。\n白丝涩图穿肠过，唯有绯文是正宫。"
        },
        {
            "id": "赵苦瓜",
            "avatar": "/assets/friends/jixiaob.webp",
            "websiteUrl": "https://blog.jixiaob.cn",
            "websiteTitle": "赵苦瓜のBlog",
            "summary": "唧唧，十七岁，是学生。"
        },
        {
            "id": "米柚子",
            "avatar": "/assets/friends/miyouzi.webp",
            "websiteUrl": "https://miyouzi.top",
            "websiteTitle": "米柚子 – 喵~",
            "summary": "台湾海龟（正在实现两年40w的小目标中。"
        },
        {
            "id": "无火的余灰",
            "avatar": "https://songxwn.com/images/favicon.png",
            "websiteUrl": "https://songxwn.com",
            "websiteTitle": "Song`s Blog",
            "summary": "#结识于零散坑群"
        },
        {
            "id": "acha666",
            "avatar": "https://acha666.cn/favicon.png",
            "websiteUrl": "https://acha666.cn",
            "websiteTitle": "Acha's Blog",
            "summary": "#结识于零散坑群"
        },
        {
            "id": "Ljcbaby",
            "avatar": "https://sdn.geekzu.org/avatar/e7033b1012a3e7c07044b31686c57523",
            "websiteUrl": "https://blog.ljcbaby.top",
            "websiteTitle": "Ljcbaby 的 网络小屋",
            "summary": "宁静的栖身之地\n#结识于零散坑群"
        },
        {
            "id": "祖熙",
            "avatar": "https://ae01.alicdn.com/kf/HTB1pHZIaq5s3KVjSZFNq6AD3FXaU.jpg",
            "websiteUrl": "https://blog.wuzuxi.com",
            "websiteTitle": "祖熙 博客",
            "summary": "向着未知的高度出发\n#结识于零散坑群"
        },
        {
            "id": "•́ .̫ •̀",
            "avatar": "/assets/friends/•́ .̫ •̀.gif",
            "background": "#50BEFB",
            "websiteUrl": "https://exe.xlsx.icu",
            "websiteTitle": "from Excel to ICU — Home",
            "summary": "每天被 Excel 折磨到死去活来\n<del>工行储友</del> #结识于零散坑群"
        }
        ]""", "application/json")


