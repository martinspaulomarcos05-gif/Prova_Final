using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(Options =>
{
    Options.AddPolicy("AcessoTotal", policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});


var app = builder.Build();
app.UseCors("AcessoTotal");

app.MapGet("/", () => "API de Marcos");

//ENDPOINTS DE CHAMADO
//GET: http://localhost:5000/api/chamado/listar
app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrado");
});

//POST: http://localhost:5000/api/chamado/cadastrar
app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});

//PATCH: http://localhost:5000/api/chamado/alterar/{id}
app.MapPatch("/api/chamado/alterar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    var chamado = ctx.Chamados.FirstOrDefault(c => c.Id == id);
    if (chamado is null)
    {
        return Results.NotFound("Nenhum Chamado encontrado");
    }

    if (chamado.Status == "Aberto")
    {
        chamado.Status = "Em atendimento";
    }
    else if (chamado.Status == "Em atendimento")
    {
        chamado.Status = "Resolvido";
    }
    else if (chamado.Status == "Resolvido")
    {
        return Results.BadRequest("O chamado já foi resolvido.");
    }
    else
    {
        chamado.Status = "Aberto";
    }

    ctx.SaveChanges();
    return Results.Ok(chamado);
});



//GET: http://localhost:5000/api/chamado/naoresolvidos
app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados
        .Where(c => c.Status == "Aberto" || c.Status == "Em atendimento")
        .ToList();

    if (chamados.Any())
    {
        return Results.Ok(chamados);
    }
    return Results.NotFound("Nenhum chamado não resolvido encontrado");
});

//GET: http://localhost:5000/api/chamado/resolvidos
app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados
        .Where(c => c.Status == "Resolvido")
        .ToList();

    if (chamados.Any())
    {
        return Results.Ok(chamados);
    }
    return Results.NotFound("Nenhum chamado resolvido");
});

app.Run();
