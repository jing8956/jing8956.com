namespace WebApi.Controllers

open System
open Microsoft.AspNetCore.Mvc
open Microsoft.Extensions.Logging
open WebApi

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
        }
        ]""", "application/json")

[<ApiController>]
[<Route("[controller]")>]
type WeatherForecastController (logger : ILogger<WeatherForecastController>) =
    inherit ControllerBase()

    let summaries =
        [|
            "Freezing"
            "Bracing"
            "Chilly"
            "Cool"
            "Mild"
            "Warm"
            "Balmy"
            "Hot"
            "Sweltering"
            "Scorching"
        |]

    [<HttpGet>]
    member _.Get() =
        let rng = System.Random()
        [|
            for index in 0..4 ->
                { Date = DateTime.Now.AddDays(float index)
                  TemperatureC = rng.Next(-20,55)
                  Summary = summaries.[rng.Next(summaries.Length)] }
        |]
